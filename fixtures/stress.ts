import { blockizeMessages, buildTimeline } from "../src/core";
import {
  representativeMessages,
  representativePlayback,
} from "./representative";

export const stressMessages = Array.from({ length: 4 }, (_, round) =>
  representativeMessages.map((message, index) => ({
    ...message,
    id: `stress-${round + 1}-${index + 1}`,
    ordinal: round * representativeMessages.length + index + 1,
    sourceText: `第 ${round + 1} 组 · ${message.sourceText}`,
  })),
).flat();

const normalizedStressBlocks = blockizeMessages(stressMessages);

export const stressPlayback = {
  ...representativePlayback,
  messageSpeedOverrides: {},
};

export const stressTimeline = buildTimeline({
  messages: stressMessages,
  blocks: normalizedStressBlocks,
  config: stressPlayback,
});

export const stressProject = {
  messages: stressMessages,
  blocks: normalizedStressBlocks,
  playback: stressPlayback,
  timeline: stressTimeline,
  accentColor: "#72B99A",
  music: null,
};
