import { spawn, spawnSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";

const startedAt = Date.now();
const output = "out/stress-metrics.mp4";
const child = spawn(process.execPath, [
  "node_modules/@remotion/cli/remotion-cli.js",
  "render",
  "src/remotion/index.ts",
  "StressVideo",
  output,
  "--pixel-format=yuv420p",
  "--color-space=bt709",
], { stdio: "inherit" });

let peakWorkingSetBytes = 0;
let samples = 0;
let sampling = false;

const sample = () => {
  if (sampling || process.platform !== "win32") return;
  sampling = true;
  try {
    const result = spawnSync("powershell.exe", [
      "-NoProfile",
      "-Command",
      "$p = Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'chrome-headless-shell.exe' -or $_.Name -eq 'ffmpeg.exe' -or ($_.Name -eq 'node.exe' -and $_.CommandLine -match 'remotion|tsx') }; [math]::Round(($p | Measure-Object WorkingSetSize -Sum).Sum)",
    ], { encoding: "utf8", timeout: 10_000 });
    const value = Number(result.stdout.trim());
    if (Number.isFinite(value) && value > 0) {
      peakWorkingSetBytes = Math.max(peakWorkingSetBytes, value);
      samples += 1;
    }
  } finally {
    sampling = false;
  }
};

const timer = setInterval(sample, 2_000);
sample();
const exitCode = await new Promise<number>((resolve, reject) => {
  child.once("error", reject);
  child.once("exit", (code) => resolve(code ?? 1));
});
clearInterval(timer);
sample();
const wallSeconds = (Date.now() - startedAt) / 1000;
await mkdir("out/verification", { recursive: true });
const report = {
  output,
  wallSeconds,
  peakWorkingSetBytes,
  peakWorkingSetMiB: Math.round(peakWorkingSetBytes / 1024 / 1024),
  samples,
  method: "Windows WorkingSetSize sampled every 2 seconds for Remotion/Chrome/FFmpeg/local tsx processes; approximate, includes local services",
  exitCode,
};
await writeFile("out/verification/stress-metrics.json", JSON.stringify(report, null, 2), "utf8");
console.log(JSON.stringify(report, null, 2));
if (exitCode !== 0) process.exit(exitCode);
