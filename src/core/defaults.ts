import type { PlaybackConfig } from "./types";

export const DEFAULT_PLAYBACK_CONFIG: PlaybackConfig = {
  fps: 30,
  globalSpeed: 1,
  textCharactersPerSecond: 12,
  userTextCharactersPerSecond: 12,
  codeLinesPerSecond: 6,
  minimumMessageHoldSeconds: 0.8,
  minimumBlockHoldSeconds: 0.6,
  scrollSeconds: 0.45,
  softDurationLimitSeconds: 120,
  startMessageId: null,
  endMessageId: null,
  messageSpeedOverrides: {},
};
