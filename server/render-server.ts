import path from "node:path";
import { randomUUID } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import express from "express";
import type { Response } from "express";
import { bundle } from "@remotion/bundler";
import {
  makeCancelSignal,
  renderMedia,
  selectComposition,
} from "@remotion/renderer";
import {
  blockizeMessages,
  buildTimeline,
  DEFAULT_PLAYBACK_CONFIG,
  validateExportOptions,
} from "../src/core";
import type { Message, PlaybackConfig, Role } from "../src/core";
import type { ConversationProject } from "../src/remotion/types";

const app = express();
const port = 3838;
const root = process.cwd();
const runtimeDirectory = path.join(root, ".runtime", "assets");
const jobsDirectory = path.join(root, "out", "jobs");
const assets = new Map<string, { path: string; name: string }>();

type Job = {
  id: string;
  status: "rendering" | "cancelling" | "done" | "error" | "cancelled";
  progress: number;
  error: string | null;
  file: string;
  clients: Set<Response>;
  cancel: () => void;
  assetIds: string[];
};
const jobs = new Map<string, Job>();
let activeJobId: string | null = null;
let bundlePromise: Promise<string> | null = null;

const getBundle = () => {
  bundlePromise ??= bundle({
    entryPoint: path.join(root, "src", "remotion", "index.ts"),
    publicDir: path.join(root, "public"),
  });
  return bundlePromise;
};

const send = (job: Job, payload: Record<string, unknown>) => {
  const body = `data: ${JSON.stringify(payload)}\n\n`;
  for (const client of job.clients) client.write(body);
};

const cleanupAssets = async (ids: string[]) => {
  await Promise.all(ids.map(async (id) => {
    const asset = assets.get(id);
    if (!asset) return;
    assets.delete(id);
    await rm(asset.path, { force: true });
  }));
};

const validRoles = new Set<Role>(["user", "assistant"]);
const finite = (value: unknown, fallback: number, min: number, max: number) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : fallback;

const parseProject = (value: unknown, musicUrl: string | null): ConversationProject => {
  if (!value || typeof value !== "object") throw new Error("项目数据无效");
  const candidate = value as Record<string, unknown>;
  if (!Array.isArray(candidate.messages) || candidate.messages.length === 0 || candidate.messages.length > 500) {
    throw new Error("消息数量必须在 1–500 之间");
  }
  let totalCharacters = 0;
  const messages: Message[] = candidate.messages.map((raw, index) => {
    const item = raw as Record<string, unknown>;
    if (!item || !validRoles.has(item.role as Role) || typeof item.sourceText !== "string") {
      throw new Error(`第 ${index + 1} 条消息格式无效`);
    }
    totalCharacters += item.sourceText.length;
    if (totalCharacters > 1_000_000) throw new Error("对话总字数不能超过 100 万");
    return {
      id: `m${String(index + 1).padStart(3, "0")}`,
      ordinal: index + 1,
      role: item.role as Role,
      sourceText: item.sourceText,
    };
  });
  const rawPlayback = (candidate.playback ?? {}) as Record<string, unknown>;
  const idOrNull = (id: unknown) => typeof id === "string" ? id : null;
  const playback: PlaybackConfig = {
    ...DEFAULT_PLAYBACK_CONFIG,
    globalSpeed: finite(rawPlayback.globalSpeed, 1, 0.25, 4),
    introFrames: candidate.format === "portrait"
      ? finite(rawPlayback.introFrames, 60, 0, 600)
      : 0,
    textCharactersPerSecond: finite(rawPlayback.textCharactersPerSecond, 12, 1, 60),
    userTextCharactersPerSecond: rawPlayback.userTextCharactersPerSecond === null
      ? null
      : finite(rawPlayback.userTextCharactersPerSecond, 12, 1, 60),
    codeLinesPerSecond: finite(rawPlayback.codeLinesPerSecond, 6, 1, 30),
    minimumMessageHoldSeconds: finite(rawPlayback.minimumMessageHoldSeconds, 0.8, 0, 10),
    minimumBlockHoldSeconds: finite(rawPlayback.minimumBlockHoldSeconds, 0.6, 0, 10),
    scrollSeconds: finite(rawPlayback.scrollSeconds, 0.45, 0.1, 5),
    startMessageId: idOrNull(rawPlayback.startMessageId),
    endMessageId: idOrNull(rawPlayback.endMessageId),
    messageSpeedOverrides: {},
  };
  if (rawPlayback.messageSpeedOverrides && typeof rawPlayback.messageSpeedOverrides === "object") {
    for (const [id, speed] of Object.entries(rawPlayback.messageSpeedOverrides)) {
      if (messages.some((message) => message.id === id)) {
        playback.messageSpeedOverrides[id] = finite(speed, 1, 0.25, 4);
      }
    }
  }
  const blocks = blockizeMessages(messages);
  const timeline = buildTimeline({ messages, blocks, config: playback });
  const accentColor = typeof candidate.accentColor === "string" && /^#[\da-f]{6}$/i.test(candidate.accentColor)
    ? candidate.accentColor
    : "#72B99A";
  return {
    messages,
    blocks,
    playback,
    timeline,
    accentColor,
    format: candidate.format === "portrait" ? "portrait" : "landscape",
    music: musicUrl ? { kind: "local", name: "soundtrack", volume: finite((candidate.music as Record<string, unknown> | null)?.volume, 0.2, 0, 1), url: musicUrl } : null,
  };
};

app.post("/api/assets", express.raw({ type: "application/octet-stream", limit: "25mb" }), async (req, res) => {
  const name = decodeURIComponent(String(req.query.name ?? ""));
  const extension = path.extname(name).toLowerCase();
  if (!Buffer.isBuffer(req.body) || req.body.length === 0 || ![".mp3", ".wav", ".m4a", ".aac", ".ogg", ".flac"].includes(extension)) {
    res.status(400).json({ error: "请提供有效的本地音频文件" });
    return;
  }
  await mkdir(runtimeDirectory, { recursive: true });
  const id = randomUUID();
  const file = path.join(runtimeDirectory, `${id}${extension}`);
  await writeFile(file, req.body);
  assets.set(id, { path: file, name: path.basename(name) });
  res.json({ assetId: id });
});

app.get("/api/assets/:id/file", (req, res) => {
  const asset = assets.get(req.params.id);
  if (!asset) { res.status(404).end(); return; }
  res.sendFile(asset.path);
});

app.use(express.json({ limit: "5mb" }));
app.post("/api/render", async (req, res) => {
  if (activeJobId) { res.status(409).json({ error: "已有渲染任务进行中，请先完成或取消" }); return; }
  const assetId = typeof req.body.musicAssetId === "string" ? req.body.musicAssetId : null;
  if (assetId && !assets.has(assetId)) { res.status(400).json({ error: "音乐资产不存在或已过期" }); return; }
  const id = randomUUID();
  const outputDirectory = path.join(jobsDirectory, id);
  const file = path.join(outputDirectory, "conversation.mp4");
  const cancellation = makeCancelSignal();
  const job: Job = { id, status: "rendering", progress: 0, error: null, file, clients: new Set(), cancel: cancellation.cancel, assetIds: assetId ? [assetId] : [] };
  jobs.set(id, job);
  activeJobId = id;
  res.json({ jobId: id });

  void (async () => {
    try {
      const musicUrl = assetId ? `http://127.0.0.1:${port}/api/assets/${assetId}/file` : null;
      const project = parseProject(req.body.project, musicUrl);
      const isPortrait = project.format === "portrait";
      const validation = validateExportOptions({
        width: isPortrait ? 1080 : 1920,
        height: isPortrait ? 1920 : 1080,
        format: project.format ?? "landscape",
        fps: 30, messages: project.messages,
        playback: project.playback, timeline: project.timeline,
        allowOverLimit: req.body.allowOverLimit === true, music: project.music,
      });
      if (!validation.ok) throw new Error(validation.issues.map((issue) => issue.message).join("；"));
      await mkdir(outputDirectory, { recursive: true });
      const serveUrl = await getBundle();
      const composition = await selectComposition({
        serveUrl,
        id: isPortrait ? "MobileConversationVideo" : "ConversationVideo",
        inputProps: project,
      });
      await renderMedia({
        composition,
        serveUrl,
        inputProps: project,
        codec: "h264",
        pixelFormat: "yuv420p",
        colorSpace: "bt709",
        outputLocation: file,
        cancelSignal: cancellation.cancelSignal,
        onProgress: ({ progress }) => {
          job.progress = progress;
          send(job, { type: "progress", progress });
        },
      });
      job.status = "done";
      job.progress = 1;
      if (activeJobId === id) activeJobId = null;
      send(job, { type: "done", url: `/api/jobs/${id}/file` });
    } catch (error) {
      if (job.status === "cancelled" || job.status === "cancelling") {
        job.status = "cancelled";
        await rm(outputDirectory, { recursive: true, force: true });
        if (activeJobId === id) activeJobId = null;
        send(job, { type: "cancelled" });
      } else {
        job.status = "error";
        job.error = error instanceof Error ? error.message : "渲染失败";
        if (activeJobId === id) activeJobId = null;
        send(job, { type: "error", error: job.error });
      }
    } finally {
      if (activeJobId === id) activeJobId = null;
      await cleanupAssets(job.assetIds);
    }
  })();
});

app.get("/api/jobs/:id/events", (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job) { res.status(404).end(); return; }
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();
  job.clients.add(res);
  send(job, { type: "progress", progress: job.progress });
  if (job.status === "done") send(job, { type: "done", url: `/api/jobs/${job.id}/file` });
  if (job.status === "error") send(job, { type: "error", error: job.error });
  if (job.status === "cancelled") send(job, { type: "cancelled" });
  req.on("close", () => job.clients.delete(res));
});

app.get("/api/jobs/:id/file", (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job || job.status !== "done") { res.status(404).json({ error: "视频尚未生成" }); return; }
  res.download(job.file, "conversation.mp4");
});

app.delete("/api/jobs/:id", async (req, res) => {
  const job = jobs.get(req.params.id);
  if (!job) { res.status(404).end(); return; }
  if (job.status === "rendering") {
    job.status = "cancelling";
    job.cancel();
  }
  res.json({ ok: true });
});

const dist = path.join(root, "dist-web");
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

const server = app.listen(port, "127.0.0.1", () => {
  console.log(`本地渲染服务：http://127.0.0.1:${port}`);
});

server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EADDRINUSE") {
    console.error(`端口 ${port} 已被占用。请使用现有服务，或先在原终端按 Ctrl+C 停止后再启动。`);
  } else {
    console.error(`本地渲染服务启动失败：${error.message}`);
  }
  process.exit(1);
});
