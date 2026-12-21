import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const executable = process.platform === "win32" ? "ffprobe.exe" : "ffprobe";
const ffmpeg = process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg";
const target = process.argv[2];

if (!target) {
  console.error("用法：npm run verify:video -- <视频路径>");
  process.exit(1);
}

const videoPath = path.resolve(target);
if (!existsSync(videoPath)) {
  console.error(`视频不存在：${videoPath}`);
  process.exit(1);
}

const run = (command: string, args: string[]) => {
  const result = spawnSync(command, args, {
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} 失败：\n${result.stderr || result.stdout}`);
  }
  return result;
};

const probe = JSON.parse(
  run(executable, [
    "-v",
    "error",
    "-show_streams",
    "-show_format",
    "-of",
    "json",
    videoPath,
  ]).stdout,
) as {
  streams: Array<Record<string, unknown>>;
  format: Record<string, unknown>;
};

const video = probe.streams.find((stream) => stream.codec_type === "video");
const audio = probe.streams.find((stream) => stream.codec_type === "audio");
const failures: string[] = [];

if (!video) failures.push("缺少视频流");
if (video?.codec_name !== "h264") failures.push("视频编码不是 H.264");
const validDimensions = (video?.width === 1920 && video?.height === 1080)
  || (video?.width === 1080 && video?.height === 1920);
if (!validDimensions) {
  failures.push(`分辨率不符合支持的横屏或竖屏规格：${video?.width ?? "?"}×${video?.height ?? "?"}`);
}
if (video?.r_frame_rate !== "30/1") failures.push("帧率不是 30 fps");
if (video?.pix_fmt !== "yuv420p") failures.push("像素格式不是 yuv420p");

const decode = run(ffmpeg, [
  "-v",
  "error",
  "-i",
  videoPath,
  "-f",
  "null",
  "-",
]);
if (decode.stderr.trim()) failures.push(`完整解码警告：${decode.stderr.trim()}`);

const videoDuration = Number(video?.duration ?? probe.format.duration);
const audioDuration = audio ? Number(audio.duration ?? probe.format.duration) : null;
if (audioDuration !== null && Number.isFinite(videoDuration)) {
  const delta = Math.abs(videoDuration - audioDuration);
  if (delta > 0.1) failures.push(`音视频结尾相差 ${delta.toFixed(3)} 秒`);
}

const outputDirectory = path.join("out", "verification");
await mkdir(outputDirectory, { recursive: true });
const report = {
  file: videoPath,
  video: {
    codec: video?.codec_name,
    width: video?.width,
    height: video?.height,
    frameRate: video?.r_frame_rate,
    frames: video?.nb_frames,
    pixelFormat: video?.pix_fmt,
    duration: videoDuration,
  },
  audio: audio
    ? { codec: audio.codec_name, duration: audioDuration }
    : null,
  fullDecode: failures.some((failure) => failure.startsWith("完整解码"))
    ? "failed"
    : "passed",
  failures,
};
await writeFile(
  path.join(outputDirectory, "report.json"),
  JSON.stringify(report, null, 2),
  "utf8",
);
console.log(JSON.stringify(report, null, 2));
if (failures.length > 0) process.exit(1);
