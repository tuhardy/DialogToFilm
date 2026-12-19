import React from "react";
import { Check, CircleAlert, Download, Film, Square } from "lucide-react";

export type ExportState = {
  status: "idle" | "rendering" | "success" | "error" | "cancelled";
  progress: number;
  downloadUrl: string | null;
  error: string | null;
};

type Props = {
  state: ExportState;
  disabled: boolean;
  onExport: () => void;
  onCancel: () => void;
};

export const ExportPanel: React.FC<Props> = ({ state, disabled, onExport, onCancel }) => (
  <section className="export-panel" aria-label="导出视频">
    <div className="export-panel__summary">
      <Film size={20} />
      <div><strong>本地 MP4 导出</strong><span>H.264 · yuv420p · 单任务渲染</span></div>
    </div>
    <div className="export-panel__action">
      {state.status === "rendering" ? (
        <>
          <div className="render-progress" role="status"><span style={{ transform: `scaleX(${state.progress})` }} /><small>{Math.round(state.progress * 100)}% · 正在渲染，请保持页面打开</small></div>
          <button className="button button--secondary" type="button" onClick={onCancel}><Square size={15} />取消</button>
        </>
      ) : (
        <button className="button button--primary" type="button" disabled={disabled} onClick={onExport}><Film size={16} />{state.status === "success" ? "重新导出" : "导出 MP4"}</button>
      )}
      {state.downloadUrl && state.status === "success" ? <a className="button button--secondary" href={state.downloadUrl} download><Download size={16} />下载视频</a> : null}
    </div>
    {state.status === "success" ? <p className="export-message is-success"><Check size={16} />视频已生成，可以下载并验收。</p> : null}
    {state.status === "cancelled" ? <p className="export-message">已取消。可以调整参数后重新导出。</p> : null}
    {state.error ? <p className="export-message is-error" role="alert"><CircleAlert size={16} />{state.error}</p> : null}
  </section>
);
