import { spawn, type ChildProcess } from "node:child_process";

type ServiceName = "web" | "render";
type Service = { url: string; label: string; args: string[] };

const services: Record<ServiceName, Service> = {
  web: {
    url: "http://127.0.0.1:5173",
    label: "网页工作台",
    args: ["node_modules/vite/bin/vite.js", "--host", "127.0.0.1"],
  },
  render: {
    url: "http://127.0.0.1:3838",
    label: "本地渲染服务",
    args: ["node_modules/tsx/dist/cli.mjs", "watch", "server/render-server.ts"],
  },
};

const inspect = async (service: Service) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1_500);
  try {
    const response = await fetch(service.url, { signal: controller.signal });
    const body = await response.text();
    if (!response.ok) return { occupied: true, ours: false };
    return { occupied: true, ours: body.includes("对话成片") };
  } catch {
    return { occupied: false, ours: false };
  } finally {
    clearTimeout(timer);
  }
};

const main = async () => {
  const states = await Promise.all(
  (Object.entries(services) as Array<[ServiceName, Service]>).map(
    async ([name, service]) => ({ name, service, ...(await inspect(service)) }),
  ),
);

const foreign = states.filter((state) => state.occupied && !state.ours);
if (foreign.length) {
  for (const state of foreign) {
    console.error(`${state.service.url} 已被其他服务占用，请先释放该端口；未启动任何新进程。`);
  }
  process.exitCode = 1;
  return;
}

const running = states.filter((state) => state.occupied && state.ours);
const missing = states.filter((state) => !state.occupied);

for (const state of running) {
  console.log(`${state.service.label}已在运行：${state.service.url}`);
}

if (missing.length === 0) {
  console.log("无需重复启动。若需重启，请先在原终端按 Ctrl+C 停止服务。");
  return;
}

const children: ChildProcess[] = [];
const stopChildren = () => {
  for (const child of children) {
    if (!child.killed) child.kill();
  }
};

for (const state of missing) {
  console.log(`正在启动${state.service.label}：${state.service.url}`);
  const child = spawn(process.execPath, state.service.args, { stdio: "inherit" });
  children.push(child);
  child.once("error", (error) => {
    console.error(`${state.service.label}启动失败：${error.message}`);
    stopChildren();
    process.exitCode = 1;
  });
  child.once("exit", (code) => {
    if (code && code !== 0) process.exitCode = code;
    stopChildren();
  });
}

process.on("SIGINT", () => {
  stopChildren();
  process.exitCode = 0;
});
process.on("SIGTERM", stopChildren);
};

await main();
