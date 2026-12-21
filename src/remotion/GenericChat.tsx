import React from "react";
import {
  AudioLines,
  Bot,
  ChevronDown,
  Copy,
  Folder,
  MessageCircle,
  Mic,
  MoreHorizontal,
  PanelLeft,
  Plus,
  RotateCcw,
  Search,
  Send,
  Settings,
  Share2,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useCurrentFrame } from "remotion";
import type { ConversationProject } from "./types";
import { ContentBlockView } from "./ContentBlockView";


const eventAtFrame = (project: ConversationProject, frame: number) => {
  let index = -1;
  for (const [eventIndex, event] of project.timeline.events.entries()) {
    if (frame < event.appearFrame) break;
    index = eventIndex;
  }
  return { index, event: project.timeline.events[index] };
};

const ChatSidebar: React.FC<{ title: string }> = ({ title }) => (
  <aside className="chat-sidebar">
    <div className="sidebar-brand"><span className="brand-symbol"><Sparkles size={20} /></span><strong>AI 对话</strong><span className="sidebar-brand-icons"><Search size={18} /><PanelLeft size={18} /></span></div>
    <button className="new-chat-button" type="button"><Plus size={18} />新对话</button>
    <nav className="sidebar-nav">
      <div className="sidebar-nav-row is-selected"><MessageCircle size={18} />对话</div>
      <div className="sidebar-nav-row"><Folder size={18} />项目</div>
      <div className="sidebar-nav-row"><Settings size={18} />设置</div>
    </nav>
    <div className="recent-label">最近</div>
    <div className="recent-list">
      <div className="recent-row is-current">{title}</div>
      <div className="recent-row">代码与创作</div>
      <div className="recent-row">灵感记录</div>
    </div>
    <div className="sidebar-account"><span className="local-avatar">你</span><div><strong>本地工作区</strong><span>内容仅在此设备处理</span></div></div>
  </aside>
);

export const GenericChat: React.FC<{ project: ConversationProject }> = ({
  project,
}) => {
  const frame = useCurrentFrame();
  const title = project.messages[0]?.sourceText.replace(/\s+/g, " ").slice(0, 16) || "新的对话";
  const { event } = eventAtFrame(project, frame);
  const visibleMessages = project.messages.filter((message) =>
    project.blocks.some((block) => {
      if (block.messageId !== message.id) return false;
      const blockEvent = project.timeline.events.find((candidate) => candidate.blockId === block.id);
      return blockEvent && frame >= blockEvent.appearFrame;
    }),
  );
  const activeInputMessage = project.messages.find((message) => {
    if (message.role !== "user") return false;
    const events = project.timeline.events.filter((candidate) => candidate.messageId === message.id);
    const first = events[0];
    const last = events.at(-1);
    return first && last && frame >= first.appearFrame && frame < last.holdEndFrame;
  });

  return (
    <div className="generic-chat" style={{ "--accent": project.accentColor } as React.CSSProperties}>
      <ChatSidebar title={title} />
      <main className="chat-main">
        <header className="chat-topbar"><span>{title}<ChevronDown className="title-chevron" size={16} /></span><div><Share2 size={19} /><MoreHorizontal size={20} /></div></header>
        <div className="conversation-scroll">
          <div className="conversation-column">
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
                  {message.role === "assistant" ? <div className="assistant-identity"><span className="assistant-avatar"><Bot size={20} /></span><span>AI 助手</span></div> : null}
                  <div className="message__body">
                    {blocks.map((block) => {
                      const blockEvent = project.timeline.events.find((candidate) => candidate.blockId === block.id);
                      if (!blockEvent || frame < blockEvent.appearFrame) return null;
                      return <ContentBlockView key={block.id} block={block} event={blockEvent} frame={frame} active={event?.blockId === block.id} />;
                    })}
                  </div>
                  {message.role === "assistant" && complete ? <div className="assistant-actions"><Copy size={16} /><ThumbsUp size={16} /><ThumbsDown size={16} /><RotateCcw size={16} /></div> : null}
                </article>
              );
            })}
          </div>
        </div>
        <div className="chat-composer"><Plus size={20} />{activeInputMessage ? (
          <div className="composer-message">
            {project.blocks.filter((block) => block.messageId === activeInputMessage.id).map((block) => {
              const blockEvent = project.timeline.events.find((candidate) => candidate.blockId === block.id);
              if (!blockEvent || frame < blockEvent.appearFrame) return null;
              return <ContentBlockView key={block.id} block={block} event={blockEvent} frame={frame} active={false} />;
            })}
          </div>
        ) : <span>给 AI 助手发送消息</span>}<div className="composer-actions"><Mic size={19} />{activeInputMessage ? <span className="send-button"><Send size={17} /></span> : <span className="voice-button"><AudioLines size={19} /></span>}</div></div>
      </main>
    </div>
  );
};
