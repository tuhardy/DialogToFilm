import React from "react";
import { continueRender, delayRender, interpolate, useCurrentFrame } from "remotion";
import type { ConversationProject } from "./types";
import { ContentBlockView } from "./ContentBlockView";

type Measurements = Record<string, { top: number; bottom: number }>;

const eventAtFrame = (project: ConversationProject, frame: number) => {
  let index = -1;
  for (const [eventIndex, event] of project.timeline.events.entries()) {
    if (frame < event.appearFrame) break;
    index = eventIndex;
  }
  return { index, event: project.timeline.events[index] };
};

export const GenericChat: React.FC<{ project: ConversationProject }> = ({
  project,
}) => {
  const frame = useCurrentFrame();
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const measureRef = React.useRef<HTMLDivElement>(null);
  const [measurements, setMeasurements] = React.useState<Measurements>({});

  React.useLayoutEffect(() => {
    let cancelled = false;
    const handle = delayRender("Loading local fonts and measuring conversation");
    const measure = () => {
      if (cancelled || !measureRef.current) return;
      const rootTop = measureRef.current.getBoundingClientRect().top;
      const next: Measurements = {};
      for (const element of measureRef.current.querySelectorAll<HTMLElement>(
        "[data-block-id]",
      )) {
        const id = element.dataset.blockId;
        if (!id) continue;
        const rect = element.getBoundingClientRect();
        next[id] = { top: rect.top - rootTop, bottom: rect.bottom - rootTop };
      }
      setMeasurements(next);
      requestAnimationFrame(() => {
        if (!cancelled) continueRender(handle);
      });
    };
    void document.fonts.ready.then(measure);
    return () => { cancelled = true; };
  }, [project.blocks]);

  const { index, event } = eventAtFrame(project, frame);
  const previousEvent = index > 0 ? project.timeline.events[index - 1] : undefined;

  const targetFor = (targetEvent: typeof event) => {
    if (!targetEvent) return 0;
    const measurement = measurements[targetEvent.blockId];
    const viewportHeight = viewportRef.current?.clientHeight ?? 780;
    if (!measurement) return 0;
    return Math.max(0, measurement.bottom - viewportHeight + 56);
  };

  const scrollFrom = targetFor(previousEvent);
  const scrollTo = targetFor(event);
  const longTarget = event
    ? (measurements[event.blockId]?.bottom ?? 0) -
      (measurements[event.blockId]?.top ?? 0) >
      (viewportRef.current?.clientHeight ?? 780) * 0.62
    : false;
  const scrollEnd = event && longTarget ? event.holdEndFrame : event?.scrollEndFrame;
  const scroll = event && scrollEnd !== undefined
    ? interpolate(frame, [event.scrollStartFrame, Math.max(event.scrollStartFrame + 1, scrollEnd)], [scrollFrom, scrollTo], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div className="generic-chat" style={{ "--accent": project.accentColor } as React.CSSProperties}>
      <header className="chat-header">
        <div>
          <strong>对话记录</strong>
          <span>CONVERSATION / LOCAL</span>
        </div>
        <span className="chat-header__status">原文回放 · 1080P</span>
      </header>
      <div className="chat-viewport" ref={viewportRef}>
        <div className="chat-stream" style={{ transform: `translateY(${-scroll}px)` }}>
          {project.messages.map((message) => {
            const blocks = project.blocks.filter((block) => block.messageId === message.id);
            const visible = blocks.some((block) => {
              const blockEvent = project.timeline.events.find((candidate) => candidate.blockId === block.id);
              return blockEvent && frame >= blockEvent.appearFrame;
            });
            if (!visible) return null;
            return (
              <article className={`message message--${message.role}`} key={message.id}>
                <div className="message__identity">
                  <span className="message__avatar">{message.role === "user" ? "你" : "AI"}</span>
                  <span>{message.role === "user" ? "用户" : "助手"}</span>
                  <span className="message__number">M{String(message.ordinal).padStart(2, "0")}</span>
                </div>
                <div className="message__body">
                  {blocks.map((block) => {
                    const blockEvent = project.timeline.events.find((candidate) => candidate.blockId === block.id);
                    if (!blockEvent || frame < blockEvent.appearFrame) return null;
                    return (
                      <ContentBlockView
                        key={block.id}
                        block={block}
                        event={blockEvent}
                        frame={frame}
                        active={event?.blockId === block.id}
                      />
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <footer className="chat-footer">
        <span>{String(Math.max(0, index + 1)).padStart(2, "0")} / {String(project.timeline.events.length).padStart(2, "0")} BLOCKS</span>
        <span>{Math.floor(frame / 30).toString().padStart(2, "0")} SEC</span>
      </footer>
      <div className="chat-measure" ref={measureRef} aria-hidden="true">
        {project.messages.map((message) => (
          <article className={`message message--${message.role}`} key={message.id}>
            <div className="message__identity">
              <span className="message__avatar">{message.role === "user" ? "你" : "AI"}</span>
              <span>{message.role === "user" ? "用户" : "助手"}</span>
              <span className="message__number">M{String(message.ordinal).padStart(2, "0")}</span>
            </div>
            <div className="message__body">
              {project.blocks.filter((block) => block.messageId === message.id).map((block) => (
                <ContentBlockView key={block.id} block={block} event={undefined} frame={0} active={false} measurement />
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
