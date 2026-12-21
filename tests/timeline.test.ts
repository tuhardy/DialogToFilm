import { describe, expect, it } from "vitest";
import { blockizeMessages, buildTimeline } from "../src/core";
import type { Message, PlaybackConfig } from "../src/core";

const messages: Message[] = [
  {
    id: "m001",
    ordinal: 1,
    role: "user",
    sourceText: "你好",
  },
];

const config: PlaybackConfig = {
  fps: 30,
  globalSpeed: 1,
  textCharactersPerSecond: 2,
  codeLinesPerSecond: 4,
  minimumMessageHoldSeconds: 1,
  minimumBlockHoldSeconds: 0.5,
  scrollSeconds: 0.5,
  softDurationLimitSeconds: 120,
  startMessageId: null,
  endMessageId: null,
  messageSpeedOverrides: {},
};

describe("timeline", () => {
  it("creates deterministic reveal, hold and scroll timing for a paragraph", () => {
    const result = buildTimeline({
      messages,
      blocks: blockizeMessages(messages),
      config,
    });

    expect(result).toEqual({
      fps: 30,
      durationInFrames: 75,
      estimatedSeconds: 2.5,
      events: [
        {
          id: "m001-b001-event",
          messageId: "m001",
          blockId: "m001-b001",
          kind: "paragraph",
          appearFrame: 0,
          revealEndFrame: 30,
          holdEndFrame: 45,
          scrollStartFrame: 0,
          scrollEndFrame: 15,
        },
      ],
      warnings: [],
    });
  });

  it("applies global and per-message speed to every time budget", () => {
    const result = buildTimeline({
      messages,
      blocks: blockizeMessages(messages),
      config: {
        ...config,
        globalSpeed: 2,
        messageSpeedOverrides: { m001: 1.5 },
      },
    });

    expect(result).toMatchObject({
      durationInFrames: 25,
      estimatedSeconds: 25 / 30,
      events: [
        {
          appearFrame: 0,
          revealEndFrame: 10,
          holdEndFrame: 15,
          scrollStartFrame: 0,
          scrollEndFrame: 5,
        },
      ],
    });
  });

  it("limits the timeline to an inclusive message id range", () => {
    const twoMessages: Message[] = [
      messages[0]!,
      {
        id: "m002",
        ordinal: 2,
        role: "assistant",
        sourceText: "再见",
      },
    ];

    const result = buildTimeline({
      messages: twoMessages,
      blocks: blockizeMessages(twoMessages),
      config: {
        ...config,
        startMessageId: "m002",
        endMessageId: "m002",
      },
    });

    expect(result).toMatchObject({
      durationInFrames: 75,
      events: [
        {
          messageId: "m002",
          blockId: "m002-b001",
          appearFrame: 0,
        },
      ],
    });
    expect(result.events).toHaveLength(1);
  });

  it("warns beyond the soft duration limit without changing the timeline", () => {
    const result = buildTimeline({
      messages,
      blocks: blockizeMessages(messages),
      config: { ...config, softDurationLimitSeconds: 2 },
    });

    expect(result).toMatchObject({
      durationInFrames: 75,
      estimatedSeconds: 2.5,
      warnings: [
        {
          code: "soft-duration-exceeded",
          limitSeconds: 2,
          estimatedSeconds: 2.5,
        },
      ],
    });
  });

  it("uses independent input speeds for user and assistant messages", () => {
    const twoRoles: Message[] = [
      messages[0]!,
      { id: "m002", ordinal: 2, role: "assistant", sourceText: "你好" },
    ];
    const result = buildTimeline({
      messages: twoRoles,
      blocks: blockizeMessages(twoRoles),
      config: { ...config, userTextCharactersPerSecond: 4 },
    });

    expect(result).toMatchObject({
      durationInFrames: 135,
      events: [
        { messageId: "m001", revealEndFrame: 15 },
        { messageId: "m002", appearFrame: 60, revealEndFrame: 90 },
      ],
    });
  });

  it("includes the mobile intro in total duration and soft-limit warnings", () => {
    const result = buildTimeline({
      messages,
      blocks: blockizeMessages(messages),
      config: { ...config, introFrames: 60, softDurationLimitSeconds: 2 },
    });

    expect(result).toMatchObject({
      durationInFrames: 135,
      estimatedSeconds: 4.5,
      warnings: [
        {
          code: "soft-duration-exceeded",
          limitSeconds: 2,
          estimatedSeconds: 4.5,
        },
      ],
    });
  });
});
