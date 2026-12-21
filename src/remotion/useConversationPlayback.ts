import { useCurrentFrame } from "remotion";
import type { ConversationProject } from "./types";

export const useConversationPlayback = (project: ConversationProject) => {
  const frame = useCurrentFrame();
  let eventIndex = -1;
  for (const [index, event] of project.timeline.events.entries()) {
    if (frame < event.appearFrame) break;
    eventIndex = index;
  }
  const event = project.timeline.events[eventIndex];
  const visibleMessages = project.messages.filter((message) =>
    project.blocks.some((block) => {
      if (block.messageId !== message.id) return false;
      const blockEvent = project.timeline.events.find(
        (candidate) => candidate.blockId === block.id,
      );
      return blockEvent && frame >= blockEvent.appearFrame;
    }),
  );
  const activeInputMessage = project.messages.find((message) => {
    if (message.role !== "user") return false;
    const events = project.timeline.events.filter(
      (candidate) => candidate.messageId === message.id,
    );
    const first = events[0];
    const last = events.at(-1);
    return first && last && frame >= first.appearFrame && frame < last.holdEndFrame;
  });

  return { frame, event, visibleMessages, activeInputMessage };
};
