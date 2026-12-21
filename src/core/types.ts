export type Role = "user" | "assistant";

export type Message = {
  id: string;
  ordinal: number;
  role: Role;
  sourceText: string;
};

export type ContentBlock =
  | {
      id: string;
      messageId: string;
      kind: "paragraph";
      text: string;
      ordinal: number;
    }
  | {
      id: string;
      messageId: string;
      kind: "code";
      text: string;
      language: string | null;
      lineCount: number;
      ordinal: number;
    };

export type PlaybackConfig = {
  fps: 30;
  globalSpeed: number;
  introFrames?: number;
  textCharactersPerSecond: number;
  userTextCharactersPerSecond?: number | null;
  codeLinesPerSecond: number;
  minimumMessageHoldSeconds: number;
  minimumBlockHoldSeconds: number;
  scrollSeconds: number;
  softDurationLimitSeconds: number;
  startMessageId: string | null;
  endMessageId: string | null;
  messageSpeedOverrides: Record<string, number>;
};

export type TimelineEvent = {
  id: string;
  messageId: string;
  blockId: string;
  kind: ContentBlock["kind"];
  appearFrame: number;
  revealEndFrame: number;
  holdEndFrame: number;
  scrollStartFrame: number;
  scrollEndFrame: number;
};

export type TimelineWarning = {
  code: "soft-duration-exceeded";
  limitSeconds: number;
  estimatedSeconds: number;
};

export type Timeline = {
  fps: 30;
  durationInFrames: number;
  estimatedSeconds: number;
  events: TimelineEvent[];
  warnings: TimelineWarning[];
};

export type BuildTimelineInput = {
  messages: Message[];
  blocks: ContentBlock[];
  config: PlaybackConfig;
};

export type LocalMusicOptions = {
  kind: "local";
  name: string;
  volume: number;
};

export type ExportOptionsInput = {
  width: number;
  height: number;
  fps: 30;
  format?: "landscape" | "portrait";
  messages: Message[];
  playback: PlaybackConfig;
  timeline: Timeline;
  allowOverLimit: boolean;
  music: LocalMusicOptions | null;
};

export type ExportIssue = {
  field: string;
  message: string;
};

export type ExportValidation =
  | { ok: true }
  | { ok: false; issues: ExportIssue[] };

export type InputIssue = {
  line: number;
  message: string;
};

export type ParseResult =
  | { ok: true; messages: Message[] }
  | { ok: false; issues: InputIssue[] };
