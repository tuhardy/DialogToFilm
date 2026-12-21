import React from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import { interpolate } from "remotion";
import type { ContentBlock, TimelineEvent } from "../core";

type Props = {
  block: ContentBlock;
  event: TimelineEvent | undefined;
  frame: number;
  active: boolean;
  measurement?: boolean;
};

type InlineStyle = "text" | "bold" | "italic" | "code" | "link";
type InlinePart = { start: number; content: string; style: InlineStyle };

const inlinePattern = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
const length = (value: string) => Array.from(value).length;

const InlineMarkdown: React.FC<{ text: string; visible: number }> = ({
  text,
  visible,
}) => {
  const parts: InlinePart[] = [];
  let cursor = 0;
  let rawCursor = 0;
  for (const match of text.matchAll(inlinePattern)) {
    const index = match.index ?? 0;
    const token = match[0];
    const before = text.slice(cursor, index);
    if (before) parts.push({ start: rawCursor, content: before, style: "text" });
    const style = token.startsWith("**")
      ? "bold"
      : token.startsWith("*")
        ? "italic"
        : token.startsWith("`")
          ? "code"
          : "link";
    const markerLength = style === "bold" ? 2 : 1;
    const content = style === "link"
      ? token.slice(1, token.indexOf("]("))
      : token.slice(markerLength, -markerLength);
    parts.push({
      start: rawCursor + length(before) + markerLength,
      content,
      style,
    });
    rawCursor += length(before) + length(token);
    cursor = index + token.length;
  }
  const remaining = text.slice(cursor);
  if (remaining) parts.push({ start: rawCursor, content: remaining, style: "text" });

  return parts.map((part, index) => {
    const start = part.start;
    const visibleCharacters = Math.max(0, Math.min(length(part.content), visible - start));
    if (visibleCharacters <= 0) return null;
    const content = Array.from(part.content).slice(0, visibleCharacters).join("");
    return (
      <React.Fragment key={`${start}-${index}`}>
        {part.style === "bold" ? <strong>{content}</strong>
          : part.style === "italic" ? <em>{content}</em>
            : part.style === "code" ? <code className="inline-code">{content}</code>
              : part.style === "link" ? <span className="text-link">{content}</span>
                : content}
      </React.Fragment>
    );
  });
};

const StreamLine: React.FC<{ text: string; visible: number; showCursor?: boolean }> = ({
  text,
  visible,
  showCursor = false,
}) => {
  if (!text.trim()) return <div className="stream-space" />;
  const heading = /^(#{1,3})\s+/.exec(text);
  const bullet = /^[-*]\s+/.exec(text);
  const numbered = /^(\d+)\.\s+/.exec(text);
  const prefix = heading?.[0] ?? bullet?.[0] ?? numbered?.[0] ?? "";
  const contentVisible = Math.max(0, visible - length(prefix));
  if (contentVisible <= 0) return null;
  const content = text.slice(prefix.length);
  const body = <><InlineMarkdown text={content} visible={contentVisible} />{showCursor ? <span className="stream-cursor is-visible" /> : null}</>;
  if (heading) {
    const level = Math.min(3, heading[1]?.length ?? 1);
    return <div className={`stream-heading stream-heading--${level}`}>{body}</div>;
  }
  if (bullet) return <div className="stream-list-item"><span className="list-marker">•</span><span>{body}</span></div>;
  if (numbered) return <div className="stream-list-item"><span className="list-marker">{numbered[1]}.</span><span>{body}</span></div>;
  return <div className="stream-line">{body}</div>;
};

export const ContentBlockView: React.FC<Props> = ({
  block,
  event,
  frame,
  active,
  measurement = false,
}) => {
  const revealProgress = measurement || !event
    ? 1
    : interpolate(frame, [event.appearFrame, event.revealEndFrame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const totalCharacters = length(block.text);
  const visibleCharacters = measurement
    ? totalCharacters
    : Math.floor(totalCharacters * revealProgress);
  const lines = block.text.split("\n");
  let consumed = 0;
  const streaming = Boolean(!measurement && event && revealProgress < 1 && visibleCharacters > 0);
  let cursorLineIndex = 0;
  let cursorRemaining = visibleCharacters;
  for (const [index, line] of lines.entries()) {
    if (cursorRemaining > 0) cursorLineIndex = index;
    cursorRemaining -= length(line) + 1;
  }

  return (
    <div className={`content-block content-block--${block.kind}${active ? " is-current" : ""}`} data-block-id={block.id}>
      {block.kind === "code" ? (
        <>
          <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
            {`\`\`\`${block.language ?? "text"}\n${Array.from(block.text).slice(0, visibleCharacters).join("")}`}
          </ReactMarkdown>
          {streaming ? <span className={`stream-cursor${frame % 16 < 8 ? " is-visible" : ""}`} /> : null}
        </>
      ) : (
        <div className="paragraph-stream">
          {lines.map((line, index) => {
            const lineStart = consumed;
            consumed += length(line) + (index < lines.length - 1 ? 1 : 0);
            return (
              <StreamLine
                key={`${block.id}-line-${index}`}
                text={line}
                visible={Math.max(0, visibleCharacters - lineStart)}
                showCursor={streaming && index === cursorLineIndex && frame % 16 < 8}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
