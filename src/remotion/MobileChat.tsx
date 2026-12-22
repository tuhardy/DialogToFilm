import React from "react";
import {
  AudioLines,
  Bot,
  ChevronDown,
  Copy,
  Mic,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Send,
  Share2,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { interpolate, useCurrentFrame } from "remotion";
import { ContentBlockView } from "./ContentBlockView";
import { useConversationPlayback } from "./useConversationPlayback";
import type { ConversationProject } from "./types";

export const MobileIntro: React.FC<{ project: ConversationProject }> = ({
  project,
}) => {
  const frame = useCurrentFrame();
  const source = project.messages.find((message) => message.role === "user")?.sourceText
    ?? project.messages[0]?.sourceText
    ?? "一段真实对话";
  const fontSize = source.length > 120 ? 46 : source.length > 60 ? 56 : 72;
  const opacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, 12], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div className="mobile-intro">
      <h1 style={{ fontSize, opacity, transform: `translateY(${translateY}px)` }}>{source}</h1>
    </div>
  );
};

export const MobileChat: React.FC<{ project: ConversationProject }> = ({
  project,
}) => {
  const { frame, event, visibleMessages, activeInputMessage } = useConversationPlayback(project);

  return (
    <div className="mobile-chat" style={{ "--accent": project.accentColor } as React.CSSProperties}>
      <header className="mobile-topbar">
        <div className="mobile-topbar-brand"><span className="mobile-brand-icon"><Sparkles size={34} /></span><strong>AI 对话</strong><ChevronDown size={30} /></div>
        <div className="mobile-topbar-actions"><Share2 size={32} /><MoreHorizontal size={34} /></div>
      </header>
      <div className="mobile-conversation-scroll">
        <div className={`mobile-conversation-column${visibleMessages.length <= 2 ? " is-early" : ""}`}>
          {visibleMessages.map((message) => {
            const blocks = project.blocks.filter((block) => block.messageId === message.id);
            const messageEvents = blocks.map((block) => project.timeline.events.find((candidate) => candidate.blockId === block.id)).filter((candidate) => candidate !== undefined);
            const visible = message.role === "user"
              ? messageEvents.every((candidate) => frame >= candidate.holdEndFrame)
              : messageEvents.some((candidate) => frame >= candidate.appearFrame);
            if (!visible) return null;
            const complete = messageEvents.every((candidate) => frame >= candidate.holdEndFrame);
            return (
              <article className={`message message--${message.role}`} key={message.id}>
                {message.role === "assistant" ? <div className="assistant-identity"><span className="assistant-avatar"><Bot size={32} /></span><span>AI 助手</span></div> : null}
                <div className="message__body">
                  {blocks.map((block) => {
                    const blockEvent = project.timeline.events.find((candidate) => candidate.blockId === block.id);
                    if (!blockEvent || frame < blockEvent.appearFrame) return null;
                    return <ContentBlockView key={block.id} block={block} event={blockEvent} frame={frame} active={event?.blockId === block.id} />;
                  })}
                </div>
                {message.role === "assistant" && complete ? <div className="assistant-actions"><Copy size={30} /><ThumbsUp size={30} /><ThumbsDown size={30} /><RotateCcw size={30} /></div> : null}
              </article>
            );
          })}
        </div>
      </div>
      <div className="mobile-composer"><Plus size={34} />{activeInputMessage ? (
        <div className="composer-message">
          {project.blocks.filter((block) => block.messageId === activeInputMessage.id).map((block) => {
            const blockEvent = project.timeline.events.find((candidate) => candidate.blockId === block.id);
            if (!blockEvent || frame < blockEvent.appearFrame) return null;
            return <ContentBlockView key={block.id} block={block} event={blockEvent} frame={frame} active={false} />;
          })}
        </div>
      ) : <span>给 AI 助手发送消息</span>}<div className="composer-actions"><Mic size={32} />{activeInputMessage ? <span className="send-button"><Send size={30} /></span> : <span className="voice-button"><AudioLines size={32} /></span>}</div></div>
    </div>
  );
};
