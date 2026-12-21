import {
  blockizeMessages,
  buildTimeline,
  DEFAULT_PLAYBACK_CONFIG,
  parseConversation,
} from "../src/core";

export const REPRESENTATIVE_SOURCE = `用户：请用一个例子说明状态机，并让中文、English 和 Emoji 🚀 混排在同一屏中。
助手：可以。状态机的关键是：当前状态、输入事件，以及确定性的迁移规则。比如 \`idle → loading → ready\`，每一次变化都应由输入明确触发。
\`\`\`ts
type State = "idle" | "loading" | "ready";
type Event = { type: "submit" } | { type: "success" };

function transition(state: State, event: Event): State {
  if (state === "idle" && event.type === "submit") return "loading";
  if (state === "loading" && event.type === "success") return "ready";
  return state;
}
\`\`\`
用户：如果回答很长，视频应该怎样保持阅读位置，而不是突然跳到下一条？
助手：长内容需要拆成稳定的块。普通段落逐字输出，代码按源码前缀逐步生成；视窗只跟随当前块，旧消息在空间不足时自然离开。
助手：这是一段用于压力验证的长中文说明。我们故意让内容超过普通气泡的高度，检查本地字体加载后是否发生换行变化，检查滚动是否只在需要时发生，也检查超长链接 https://example.com/this/is/a/very/long/path/that/must/wrap/without/creating/horizontal/scrolling 和代码中的缩进是否仍然清晰。预览与成片必须读取同一份时间线，不能各自猜测动画进度。✅
\`\`\`css
.chat-viewport {
  overflow: hidden;
  overflow-wrap: anywhere;
  color: #e4e9df;
  background: #101915;
}
.code-line {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
}
\`\`\``;

const parsed = parseConversation(REPRESENTATIVE_SOURCE);
if (!parsed.ok) throw new Error(JSON.stringify(parsed.issues));

export const representativeMessages = parsed.messages;
export const representativeBlocks = blockizeMessages(parsed.messages);
export const representativePlayback = {
  ...DEFAULT_PLAYBACK_CONFIG,
  globalSpeed: 1.6,
  messageSpeedOverrides: { m005: 1.25 },
};
export const representativeTimeline = buildTimeline({
  messages: representativeMessages,
  blocks: representativeBlocks,
  config: representativePlayback,
});

export const representativeProject = {
  messages: representativeMessages,
  blocks: representativeBlocks,
  playback: representativePlayback,
  timeline: representativeTimeline,
  accentColor: "#5F68C5",
  music: {
    kind: "local" as const,
    name: "representative.mp3",
    volume: 0.16,
  },
};
