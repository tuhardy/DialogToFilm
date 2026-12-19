import { readFile, writeFile } from "node:fs/promises";
import { representativeProject } from "../fixtures/representative";
import { stressProject } from "../fixtures/stress";
import type { ConversationProject } from "../src/remotion/types";

const base = "http://127.0.0.1:3838";

type JobEvent = {
  type: "progress" | "done" | "error" | "cancelled";
  progress?: number;
  url?: string;
  error?: string;
};

const start = async (project: ConversationProject, allowOverLimit: boolean, musicAssetId: string | null = null) => {
  const response = await fetch(`${base}/api/render`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ project, musicAssetId, allowOverLimit }),
  });
  const payload = await response.json() as { jobId?: string; error?: string };
  if (!response.ok || !payload.jobId) throw new Error(payload.error ?? "任务创建失败");
  return payload.jobId;
};

const waitForJob = async (id: string, onProgress?: (progress: number) => Promise<void>) => {
  const response = await fetch(`${base}/api/jobs/${id}/events`);
  if (!response.body) throw new Error("SSE 响应为空");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let handledProgress = false;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const packets = buffer.split("\n\n");
    buffer = packets.pop() ?? "";
    for (const packet of packets) {
      const line = packet.split("\n").find((entry) => entry.startsWith("data: "));
      if (!line) continue;
      const event = JSON.parse(line.slice(6)) as JobEvent;
      if (event.type === "progress" && onProgress && !handledProgress && (event.progress ?? 0) > 0) {
        handledProgress = true;
        await onProgress(event.progress ?? 0);
      }
      if (event.type !== "progress") {
        await reader.cancel();
        return event;
      }
    }
  }
  throw new Error("任务事件流意外结束");
};

if (process.env.SKIP_CANCEL !== "1") {
  const stressId = await start(stressProject, true);
  console.log(`已创建长任务：${stressId}`);
  const cancelled = await waitForJob(stressId, async () => {
    const response = await fetch(`${base}/api/jobs/${stressId}`, { method: "DELETE" });
    if (!response.ok) throw new Error("取消请求失败");
  });
  if (cancelled.type !== "cancelled") throw new Error(`长任务未取消：${JSON.stringify(cancelled)}`);
  console.log("长任务已取消，开始重试短任务");
}

const shortProject: ConversationProject = {
  ...representativeProject,
  music: null,
  playback: {
    ...representativeProject.playback,
    startMessageId: "m001",
    endMessageId: "m001",
    messageSpeedOverrides: {},
  },
};
let musicAssetId: string | null = null;
if (process.env.WITH_MUSIC === "1") {
  const audio = await readFile("public/music/representative.mp3");
  const assetResponse = await fetch(`${base}/api/assets?name=representative.mp3`, {
    method: "POST",
    headers: { "Content-Type": "application/octet-stream" },
    body: audio,
  });
  const asset = await assetResponse.json() as { assetId?: string; error?: string };
  if (!assetResponse.ok || !asset.assetId) throw new Error(asset.error ?? "音乐上传失败");
  musicAssetId = asset.assetId;
}
const shortId = await start(shortProject, false, musicAssetId);
const done = await waitForJob(shortId);
if (done.type !== "done" || !done.url) throw new Error(`短任务失败：${JSON.stringify(done)}`);
const video = await fetch(`${base}${done.url}`);
if (!video.ok) throw new Error("MP4 下载失败");
const output = "out/api-test.mp4";
await writeFile(output, Buffer.from(await video.arrayBuffer()));
console.log(`短任务导出成功：${output}`);
