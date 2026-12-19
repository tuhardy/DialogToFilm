import React from "react";
import type { ConversationProject } from "../../src/remotion/types";
import type { ExportState } from "./components/ExportPanel";

const initialState: ExportState = {
  status: "idle",
  progress: 0,
  downloadUrl: null,
  error: null,
};

export const useExportJob = () => {
  const [state, setState] = React.useState<ExportState>(initialState);
  const eventsRef = React.useRef<EventSource | null>(null);
  const jobRef = React.useRef<string | null>(null);

  const closeEvents = () => {
    eventsRef.current?.close();
    eventsRef.current = null;
  };

  const start = async (project: ConversationProject, music: File | null, allowOverLimit: boolean) => {
    closeEvents();
    setState({ ...initialState, status: "rendering" });
    try {
      let musicAssetId: string | null = null;
      if (music) {
        const assetResponse = await fetch(`/api/assets?name=${encodeURIComponent(music.name)}`, {
          method: "POST",
          headers: { "Content-Type": "application/octet-stream" },
          body: music,
        });
        const asset = await assetResponse.json() as { assetId?: string; error?: string };
        if (!assetResponse.ok || !asset.assetId) throw new Error(asset.error ?? "无法准备本地音乐");
        musicAssetId = asset.assetId;
      }
      const response = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project, musicAssetId, allowOverLimit }),
      });
      const payload = await response.json() as { jobId?: string; error?: string };
      if (!response.ok || !payload.jobId) throw new Error(payload.error ?? "无法创建本地渲染任务");
      const jobId = payload.jobId;
      jobRef.current = jobId;
      const events = new EventSource(`/api/jobs/${jobId}/events`);
      eventsRef.current = events;
      events.onmessage = (message) => {
        const data = JSON.parse(message.data) as { type: string; progress?: number; url?: string; error?: string };
        if (data.type === "progress") setState((current) => ({ ...current, progress: data.progress ?? 0 }));
        if (data.type === "done") {
          closeEvents();
          setState({ status: "success", progress: 1, downloadUrl: data.url ?? null, error: null });
        }
        if (data.type === "error") {
          closeEvents();
          setState({ status: "error", progress: 0, downloadUrl: null, error: data.error ?? "渲染失败" });
        }
        if (data.type === "cancelled") {
          closeEvents();
          setState({ ...initialState, status: "cancelled" });
        }
      };
      events.onerror = () => {
        if (eventsRef.current === events) setState((current) => ({ ...current, error: "进度连接中断；若任务持续无响应，请取消后重试" }));
      };
    } catch (error) {
      setState({ status: "error", progress: 0, downloadUrl: null, error: error instanceof Error ? error.message : "渲染失败" });
    }
  };

  const cancel = async () => {
    if (!jobRef.current) return;
    const response = await fetch(`/api/jobs/${jobRef.current}`, { method: "DELETE" }).catch(() => null);
    if (!response?.ok) {
      setState((current) => ({ ...current, error: "取消请求失败，请检查本地渲染服务" }));
    }
  };

  React.useEffect(() => closeEvents, []);
  return { state, start, cancel };
};
