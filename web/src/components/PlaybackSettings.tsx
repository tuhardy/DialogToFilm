import React from "react";
import { Music2, X } from "lucide-react";
import type { Message, PlaybackConfig, Timeline } from "../../../src/core";

type Props = {
  messages: Message[];
  playback: PlaybackConfig;
  timeline: Timeline;
  allowOverLimit: boolean;
  format: "landscape" | "portrait";
  musicName: string | null;
  musicVolume: number;
  accentColor: string;
  onPlaybackChange: (patch: Partial<PlaybackConfig>) => void;
  onFormatChange: (format: "landscape" | "portrait") => void;
  onAllowOverLimit: (allow: boolean) => void;
  onMusic: (file: File | null) => void;
  onMusicVolume: (volume: number) => void;
  onAccentColor: (color: string) => void;
};

export const PlaybackSettings: React.FC<Props> = ({
  messages,
  playback,
  timeline,
  allowOverLimit,
  format,
  musicName,
  musicVolume,
  accentColor,
  onPlaybackChange,
  onFormatChange,
  onAllowOverLimit,
  onMusic,
  onMusicVolume,
  onAccentColor,
}) => {
  const musicRef = React.useRef<HTMLInputElement>(null);
  const [overrideMessageId, setOverrideMessageId] = React.useState("");
  const overrideSpeed = overrideMessageId
    ? playback.messageSpeedOverrides[overrideMessageId] ?? 1
    : 1;
  const seconds = Math.round(timeline.estimatedSeconds);
  const duration = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const messageOptions = messages.map((message) => (
    <option value={message.id} key={message.id}>
      第 {message.ordinal} 条 · {message.role === "user" ? "用户" : "助手"} · {message.sourceText.slice(0, 18)}
    </option>
  ));

  return (
    <aside className="work-panel settings-panel" aria-labelledby="settings-title">
      <div className="panel-heading">
        <div><h2 id="settings-title">播放设置</h2><p>调整会同时作用于预览与导出</p></div>
      </div>
      <div className={`duration-readout${timeline.warnings.length ? " has-warning" : ""}`}>
        <span>预估成片</span><strong>{duration}</strong><small>{format === "portrait" ? "1080 × 1920" : "1920 × 1080"} · 30 FPS</small>
      </div>
      {timeline.warnings.length ? (
        <label className="warning-check">
          <input type="checkbox" checked={allowOverLimit} onChange={(event) => onAllowOverLimit(event.target.checked)} />
          <span>超过两分钟。请缩小范围，或勾选确认放宽到 {duration}。</span>
        </label>
      ) : null}
      <label className="field"><span>画幅</span><select value={format} onChange={(event) => onFormatChange(event.target.value as "landscape" | "portrait")}><option value="landscape">16:9 横屏</option><option value="portrait">9:16 竖屏</option></select></label>
      <div className="field-grid">
        <label className="field"><span>起始消息</span><select value={playback.startMessageId ?? ""} onChange={(event) => onPlaybackChange({ startMessageId: event.target.value || null })}><option value="">第一条</option>{messageOptions}</select></label>
        <label className="field"><span>结束消息</span><select value={playback.endMessageId ?? ""} onChange={(event) => onPlaybackChange({ endMessageId: event.target.value || null })}><option value="">最后一条</option>{messageOptions}</select></label>
      </div>
      <label className="field range-field">
        <span>全局速度 <output>{playback.globalSpeed.toFixed(1)}×</output></span>
        <input type="range" min="0.5" max="2.5" step="0.1" value={playback.globalSpeed} onChange={(event) => onPlaybackChange({ globalSpeed: Number(event.target.value) })} />
        <span className="range-labels"><small>0.5×</small><small>2.5×</small></span>
      </label>
      <label className="field"><span>用户输入速度 <output>{playback.userTextCharactersPerSecond ?? playback.textCharactersPerSecond} 字/秒</output></span><input type="range" min="1" max="30" step="1" value={playback.userTextCharactersPerSecond ?? playback.textCharactersPerSecond} onChange={(event) => onPlaybackChange({ userTextCharactersPerSecond: Number(event.target.value) })} /></label>
      <label className="field"><span>助手输出速度 <output>{playback.textCharactersPerSecond} 字/秒</output></span><input type="range" min="1" max="30" step="1" value={playback.textCharactersPerSecond} onChange={(event) => onPlaybackChange({ textCharactersPerSecond: Number(event.target.value) })} /></label>
      <label className="field"><span>最短阅读停留 <output>{playback.minimumBlockHoldSeconds.toFixed(1)} 秒</output></span><input type="range" min="0.2" max="3" step="0.1" value={playback.minimumBlockHoldSeconds} onChange={(event) => onPlaybackChange({ minimumBlockHoldSeconds: Number(event.target.value) })} /></label>
      <label className="field"><span>单条速度覆盖</span><select value={overrideMessageId} onChange={(event) => setOverrideMessageId(event.target.value)}><option value="">选择一条消息</option>{messageOptions}</select></label>
      {overrideMessageId ? <label className="field"><span>第 {messages.find((message) => message.id === overrideMessageId)?.ordinal ?? 0} 条速度 <output>{overrideSpeed.toFixed(2)}×</output></span><input type="range" min="0.5" max="2" step="0.05" value={overrideSpeed} onChange={(event) => onPlaybackChange({ messageSpeedOverrides: { ...playback.messageSpeedOverrides, [overrideMessageId]: Number(event.target.value) } })} /></label> : null}
      <fieldset className="accent-field"><legend>强调色</legend><div className="swatches">{["#5F68C5", "#4B748F", "#8A6545", "#7A5A91"].map((color) => <button key={color} type="button" className={`swatch${accentColor === color ? " is-selected" : ""}`} style={{ backgroundColor: color }} aria-label={`使用强调色 ${color}`} aria-pressed={accentColor === color} onClick={() => onAccentColor(color)} />)}</div></fieldset>
      <div className="music-field">
        <div className="music-field__heading"><span>背景音乐</span>{musicName ? <button className="text-button" type="button" onClick={() => onMusic(null)}><X size={14} />移除</button> : null}</div>
        <button className="button button--secondary button--full" type="button" onClick={() => musicRef.current?.click()}><Music2 size={16} />{musicName ?? "选择本地音频"}</button>
        <input ref={musicRef} className="visually-hidden" type="file" accept="audio/*" onChange={(event) => { onMusic(event.target.files?.[0] ?? null); if (musicRef.current) musicRef.current.value = ""; }} />
        {musicName ? <label className="field"><span>音量 <output>{Math.round(musicVolume * 100)}%</output></span><input type="range" min="0" max="1" step="0.05" value={musicVolume} onChange={(event) => onMusicVolume(Number(event.target.value))} /></label> : <p className="field-hint">仅在本机读取，不上传远程地址</p>}
      </div>
    </aside>
  );
};
