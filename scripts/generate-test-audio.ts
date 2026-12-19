import { spawnSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.join("public", "music");
await mkdir(outputDirectory, { recursive: true });
const output = path.join(outputDirectory, "representative.mp3");
const ffmpeg = process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg";
const result = spawnSync(
  ffmpeg,
  [
    "-y",
    "-f",
    "lavfi",
    "-i",
    "aevalsrc=0.055*sin(2*PI*220*t)+0.035*sin(2*PI*277.18*t)+0.025*sin(2*PI*329.63*t):s=48000:d=130",
    "-af",
    "afade=t=in:st=0:d=2,afade=t=out:st=127:d=3",
    "-c:a",
    "libmp3lame",
    "-b:a",
    "128k",
    output,
  ],
  { stdio: "inherit" },
);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
console.log(`已生成原创测试音轨：${output}`);
