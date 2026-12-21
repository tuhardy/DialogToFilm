import React from "react";
import { Player } from "@remotion/player";
import { CircleAlert, HardDrive, ShieldCheck } from "lucide-react";
import {
  blockizeMessages,
  buildTimeline,
  DEFAULT_PLAYBACK_CONFIG,
  parseConversation,
  validateExportOptions,
} from "../../src/core";
import { REPRESENTATIVE_SOURCE } from "../../fixtures/representative";
import { ConversationComposition } from "../../src/remotion/ConversationComposition";
import { MobileConversationComposition, MOBILE_INTRO_FRAMES } from "../../src/remotion/MobileConversationComposition";
import type { ConversationProject } from "../../src/remotion/types";
import { ConversationInput } from "./components/ConversationInput";
import { PlaybackSettings } from "./components/PlaybackSettings";
import { ExportPanel } from "./components/ExportPanel";
import { useExportJob } from "./useExportJob";

type MusicSelection = { file: File; name: string; volume: number; url: string };

export const App: React.FC = () => {
  const [source, setSource] = React.useState(REPRESENTATIVE_SOURCE);
  const [viewportWidth, setViewportWidth] = React.useState(() => window.innerWidth);
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const update = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setViewportWidth(window.innerWidth), 160);
    };
    window.addEventListener("resize", update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", update);
    };
  }, []);
  const [playback, setPlayback] = React.useState({ ...DEFAULT_PLAYBACK_CONFIG, introFrames: MOBILE_INTRO_FRAMES });
  const [format, setFormat] = React.useState<"landscape" | "portrait">("portrait");
  const [allowOverLimit, setAllowOverLimit] = React.useState(false);
  const [accentColor, setAccentColor] = React.useState("#5F68C5");
  const [music, setMusic] = React.useState<MusicSelection | null>(null);
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const [validationError, setValidationError] = React.useState<string | null>(null);
  const exportJob = useExportJob();
  const parsed = React.useMemo(() => parseConversation(source), [source]);
  const messages = parsed.ok ? parsed.messages : [];
  const blocks = React.useMemo(() => blockizeMessages(messages), [source]);
  const timeline = React.useMemo(
    () => buildTimeline({ messages, blocks, config: playback }),
    [source, playback],
  );
  const project = React.useMemo<ConversationProject>(() => ({
    messages,
    blocks,
    playback,
    timeline,
    accentColor,
    format,
    music: music ? { kind: "local", name: music.name, volume: music.volume, url: music.url } : null,
  }), [source, playback, timeline, accentColor, music, format]);

  const changeSource = (next: string) => {
    setSource(next);
    setPlayback((current) => ({ ...current, startMessageId: null, endMessageId: null, messageSpeedOverrides: {} }));
    setAllowOverLimit(false);
    setValidationError(null);
  };

  const selectMusic = (file: File | null) => {
    if (music) URL.revokeObjectURL(music.url);
    if (!file) { setMusic(null); return; }
    if (file.size > 20 * 1024 * 1024 || !file.type.startsWith("audio/")) {
      setUploadError("音乐需为不超过 20 MB 的本地音频文件");
      return;
    }
    setUploadError(null);
    setMusic({ file, name: file.name, volume: 0.2, url: URL.createObjectURL(file) });
  };

  const startExport = async () => {
    const validation = validateExportOptions({
      width: format === "portrait" ? 1080 : 1920,
      height: format === "portrait" ? 1920 : 1080,
      format,
      fps: 30,
      messages,
      playback,
      timeline,
      allowOverLimit,
      music: music ? { kind: "local", name: music.name, volume: music.volume } : null,
    });
    if (!validation.ok) {
      setValidationError(validation.issues.map((issue) => issue.message).join("；"));
      return;
    }
    setValidationError(null);
    await exportJob.start(project, music?.file ?? null, allowOverLimit);
  };

  const hasDurationWarning = timeline.warnings.length > 0;
  const disabled = !parsed.ok || messages.length === 0 || (hasDurationWarning && !allowOverLimit);
  const exportState = validationError
    ? { ...exportJob.state, status: "error" as const, error: validationError }
    : exportJob.state;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="product-identity"><span className="product-mark" aria-hidden="true">对</span><h1>对话成片</h1><span className="version-label">MVP</span></div>
        <div className="local-status"><ShieldCheck size={16} /><span>本机处理</span><span className="status-divider" /><HardDrive size={15} /><span>无云端渲染</span></div>
      </header>
      <main className="workbench">
        <div className="input-area">
          <ConversationInput source={source} parsed={parsed} onChange={changeSource} onUploadError={setUploadError} />
          {uploadError ? <p className="upload-error" role="alert">{uploadError}</p> : null}
        </div>
        <section className="preview-area" aria-labelledby="preview-title">
          <div className="preview-heading"><div><h2 id="preview-title">成片预览</h2><p>预览与导出读取同一份时间线</p></div><span className="preview-badge">{format === "portrait" ? "9:16" : "16:9"}</span></div>
          <div className="player-frame">
            {parsed.ok && messages.length ? (
              <Player
                key={`${format}-${viewportWidth}`}
                component={format === "portrait" ? MobileConversationComposition : ConversationComposition}
                inputProps={project}
                durationInFrames={timeline.durationInFrames}
                fps={30}
                initialFrame={(format === "portrait" ? MOBILE_INTRO_FRAMES : 0) + Math.min(timeline.events[1]?.revealEndFrame ?? timeline.events[0]?.revealEndFrame ?? 45, timeline.durationInFrames - 1)}
                compositionWidth={format === "portrait" ? 1080 : 1920}
                compositionHeight={format === "portrait" ? 1920 : 1080}
                style={{
                  width: format === "portrait" ? "min(100%, 42.1875vh)" : "100%",
                  aspectRatio: format === "portrait" ? "9 / 16" : "16 / 9",
                  margin: format === "portrait" ? "0 auto" : undefined,
                }}
                controls
                clickToPlay
                doubleClickToFullscreen
                acknowledgeRemotionLicense
              />
            ) : (
              <div className="preview-empty"><CircleAlert size={28} /><strong>等待有效对话</strong><span>在左侧修正输入后，这里会显示成片预览。</span></div>
            )}
          </div>
          <ExportPanel state={exportState} disabled={disabled} onExport={() => void startExport()} onCancel={() => void exportJob.cancel()} />
        </section>
        <PlaybackSettings
          messages={messages}
          playback={playback}
          timeline={timeline}
          allowOverLimit={allowOverLimit}
          format={format}
          musicName={music?.name ?? null}
          musicVolume={music?.volume ?? 0.2}
          accentColor={accentColor}
          onPlaybackChange={(patch) => setPlayback((current) => ({ ...current, ...patch }))}
          onFormatChange={(nextFormat) => {
            setFormat(nextFormat);
            setPlayback((current) => ({ ...current, introFrames: nextFormat === "portrait" ? MOBILE_INTRO_FRAMES : 0 }));
          }}
          onAllowOverLimit={setAllowOverLimit}
          onMusic={selectMusic}
          onMusicVolume={(volume) => setMusic((current) => current ? { ...current, volume } : null)}
          onAccentColor={setAccentColor}
        />
      </main>
    </div>
  );
};
