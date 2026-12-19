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
  const markdown =
    block.kind === "code"
      ? `\`\`\`${block.language ?? "text"}\n${block.text}\n\`\`\``
      : block.text;

  return (
    <div
      className={`content-block content-block--${block.kind}${active ? " is-active" : ""}`}
      data-block-id={block.id}
      style={{
        clipPath: `inset(0 0 ${Math.max(0, 100 - revealProgress * 100)}% 0)`,
        opacity: 0.35 + revealProgress * 0.65,
        transform: `translateY(${(1 - revealProgress) * 8}px)`,
      }}
    >
      {active && !measurement ? (
        <span className="registration-mark" aria-hidden="true" />
      ) : null}
      <ReactMarkdown
        rehypePlugins={block.kind === "code" ? [rehypeHighlight] : []}
        components={{
          img: ({ alt }) => <span className="omitted-asset">[图片已省略{alt ? `：${alt}` : ""}]</span>,
          a: ({ children }) => <span className="text-link">{children}</span>,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
};
