import type { BuildTimelineInput, Timeline, TimelineEvent } from "./types";

export const buildTimeline = ({
  messages,
  blocks,
  config,
}: BuildTimelineInput): Timeline => {
  const events: TimelineEvent[] = [];
  const startIndex = config.startMessageId
    ? messages.findIndex((message) => message.id === config.startMessageId)
    : 0;
  const endIndex = config.endMessageId
    ? messages.findIndex((message) => message.id === config.endMessageId)
    : messages.length - 1;
  const selectedMessages =
    startIndex >= 0 && endIndex >= startIndex
      ? messages.slice(startIndex, endIndex + 1)
      : [];
  let cursor = 0;

  for (const message of selectedMessages) {
    const speed =
      config.globalSpeed * (config.messageSpeedOverrides[message.id] ?? 1);
    const messageBlocks = blocks.filter(
      (block) => block.messageId === message.id,
    );

    for (const block of messageBlocks) {
      const units =
        block.kind === "code"
          ? block.lineCount
          : Array.from(block.text).length;
      const textCharactersPerSecond = message.role === "user"
        ? config.userTextCharactersPerSecond ?? config.textCharactersPerSecond
        : config.textCharactersPerSecond;
      const unitsPerSecond =
        block.kind === "code"
          ? config.codeLinesPerSecond
          : textCharactersPerSecond;
      const revealFrames = Math.max(
        1,
        Math.ceil((units / unitsPerSecond) * config.fps / speed),
      );
      const holdFrames = Math.max(
        1,
        Math.ceil(config.minimumBlockHoldSeconds * config.fps / speed),
      );
      const scrollFrames = Math.max(
        1,
        Math.ceil(config.scrollSeconds * config.fps / speed),
      );

      events.push({
        id: `${block.id}-event`,
        messageId: message.id,
        blockId: block.id,
        kind: block.kind,
        appearFrame: cursor,
        revealEndFrame: cursor + revealFrames,
        holdEndFrame: cursor + revealFrames + holdFrames,
        scrollStartFrame: cursor,
        scrollEndFrame: cursor + scrollFrames,
      });
      cursor += revealFrames + holdFrames;
    }

    cursor += Math.max(
      1,
      Math.ceil(config.minimumMessageHoldSeconds * config.fps / speed),
    );
  }

  const durationInFrames = Math.max(1, cursor + (config.introFrames ?? 0));
  const estimatedSeconds = durationInFrames / config.fps;

  return {
    fps: config.fps,
    durationInFrames,
    estimatedSeconds,
    events,
    warnings:
      estimatedSeconds > config.softDurationLimitSeconds
        ? [
            {
              code: "soft-duration-exceeded",
              limitSeconds: config.softDurationLimitSeconds,
              estimatedSeconds,
            },
          ]
        : [],
  };
};
