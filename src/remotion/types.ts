import type {
  ContentBlock,
  Message,
  PlaybackConfig,
  Timeline,
} from "../core";

export type ProjectMusic = {
  kind: "local";
  name: string;
  volume: number;
  url?: string;
};

export type ConversationProject = {
  messages: Message[];
  blocks: ContentBlock[];
  playback: PlaybackConfig;
  timeline: Timeline;
  accentColor: string;
  format?: "landscape" | "portrait";
  music: ProjectMusic | null;
};
