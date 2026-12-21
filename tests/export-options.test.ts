import { describe, expect, it } from "vitest";
import {
  blockizeMessages,
  buildTimeline,
  validateExportOptions,
} from "../src/core";
import type { Message, PlaybackConfig } from "../src/core";

const messages: Message[] = [
  { id: "m001", ordinal: 1, role: "user", sourceText: "你好" },
];

const playback: PlaybackConfig = {
  fps: 30,
  globalSpeed: 1,
  textCharactersPerSecond: 2,
  codeLinesPerSecond: 4,
  minimumMessageHoldSeconds: 1,
  minimumBlockHoldSeconds: 0.5,
  scrollSeconds: 0.5,
  softDurationLimitSeconds: 2,
  startMessageId: null,
  endMessageId: null,
  messageSpeedOverrides: {},
};

const timeline = buildTimeline({
  messages,
  blocks: blockizeMessages(messages),
  config: playback,
});

const validInput = {
  width: 1920,
  height: 1080,
  fps: 30 as const,
  messages,
  playback,
  timeline,
  allowOverLimit: false,
  music: null,
};

describe("export option validation", () => {
  it("requires explicit confirmation before exceeding the soft duration limit", () => {
    const result = validateExportOptions(validInput);

    expect(result).toEqual({
      ok: false,
      issues: [
        {
          field: "allowOverLimit",
          message: "超过 2 秒软时长限制，需明确确认放宽",
        },
      ],
    });
  });

  it("rejects dimensions outside the fixed MVP output", () => {
    const result = validateExportOptions({
      ...validInput,
      allowOverLimit: true,
      width: 1280,
      height: 720,
    });

    expect(result).toEqual({
      ok: false,
      issues: [
        {
          field: "dimensions",
          message: "首版仅支持 1920×1080 输出",
        },
      ],
    });
  });

  it("rejects a non-positive playback speed", () => {
    const result = validateExportOptions({
      ...validInput,
      allowOverLimit: true,
      playback: { ...playback, globalSpeed: 0 },
    });

    expect(result).toEqual({
      ok: false,
      issues: [
        { field: "globalSpeed", message: "播放速度必须大于 0" },
      ],
    });
  });

  it("rejects an unknown or reversed message range", () => {
    const result = validateExportOptions({
      ...validInput,
      allowOverLimit: true,
      playback: { ...playback, endMessageId: "missing" },
    });

    expect(result).toEqual({
      ok: false,
      issues: [
        { field: "range", message: "起止消息必须存在且顺序有效" },
      ],
    });
  });

  it("rejects a remote soundtrack URL", () => {
    const result = validateExportOptions({
      ...validInput,
      allowOverLimit: true,
      music: {
        kind: "local",
        name: "https://example.com/music.mp3",
        volume: 0.5,
      },
    });

    expect(result).toEqual({
      ok: false,
      issues: [{ field: "music", message: "仅支持本地音乐文件" }],
    });
  });

  it("accepts the mobile portrait output dimensions", () => {
    const result = validateExportOptions({
      ...validInput,
      format: "portrait",
      width: 1080,
      height: 1920,
      allowOverLimit: true,
    });

    expect(result).toEqual({ ok: true });
  });
});
