# 架构设计

状态：已确认，作为 MVP 实现基线
日期：2026-12-17

## 1. 架构目标

本项目优先解决四个问题：

1. 对话原文能稳定转换为结构化内容。
2. 时间线与播放帧无关、可重复、可单测。
3. Player 与 MP4 渲染消费同一份数据，避免两套动画逻辑。
4. 长消息、代码、本地字体和音乐在 Headless Chrome 中与预览一致。

首版不追求通用视频编辑能力，不引入数据库、云服务、AI 调用或插件系统。

## 2. 技术分层

```text
┌──────────────────────────────────────────────┐
│ Web 工作台（Vite + React）                   │
│ 输入、范围、参数、时长预估、Player、导出控制 │
└───────────────────┬──────────────────────────┘
                    │ 只调用公共 core interface
┌───────────────────▼──────────────────────────┐
│ Core（纯 TypeScript，无 DOM / Node 副作用）  │
│ parse → blockize → timeline → export validate│
└───────────────────┬──────────────────────────┘
                    │ 同一 Project / Timeline
          ┌─────────┴──────────┐
          │                    │
┌─────────▼─────────┐  ┌───────▼────────────────┐
│ Remotion Adapter  │  │ Local Export Adapter   │
│ Composition/Player│  │ 后期：Express + render │
│ 字体、音乐、滚动  │  │ 回环监听、任务、清理   │
└───────────────────┘  └───────┬────────────────┘
                               │
                     ┌─────────▼─────────┐
                     │ MP4 + FFprobe/FFmpeg│
                     │ 编码与独立验收       │
                     └────────────────────┘
```

### 依赖规则

- `core` 不 import React、Remotion、Express、DOM 或 Node API。
- Web 与 Remotion 可以依赖 `core`，`core` 不反向依赖它们。
- Player 与最终渲染使用同一个 `ConversationComposition`，禁止复制一套“导出专用”动画。
- 本地服务是 adapter，不拥有时间线逻辑。
- 第三方 Markdown/高亮库隐藏在内容渲染模块后，不进入核心数据结构的公共 interface。

## 3. 目录结构

```text
docs/
  ARCHITECTURE.md
  IMPLEMENTATION.md
  VALIDATION.md
src/
  core/
    index.ts                 # 明确的公共 interface
    types.ts                 # 稳定的领域类型
    defaults.ts              # 默认播放参数
    conversation.ts          # 文本解析 seam
    content.ts               # 内容分块 seam
    timeline.ts              # 确定性时间线 seam
    export-options.ts        # 导出参数校验 seam
  remotion/
    index.ts                 # Remotion 入口与本地 Fontsource 字体
    Root.tsx                 # Composition 注册与 metadata
    ConversationComposition.tsx
    MobileConversationComposition.tsx # 9:16 大字开场 + 原生聊天
    MobileChat.tsx             # 竖屏消息与 composer
    useConversationPlayback.ts # 横竖屏共享的播放状态
    GenericChat.tsx          # 消息、composer 输入流程与底部布局
    ContentBlockView.tsx
    Soundtrack.tsx
    styles.css
web/
  index.html
  src/
    main.tsx
    App.tsx
    components/
    useExportJob.ts          # 本地任务、SSE、取消与下载
server/
  render-server.ts           # 只监听 127.0.0.1
fixtures/
  representative.ts          # 20–30 秒中文/Emoji/代码/音乐片段
  stress.ts                  # 接近两分钟的压力对话
tests/
  conversation.test.ts
  content.test.ts
  timeline.test.ts
  export-options.test.ts
public/
  licenses/                  # 本地字体与 Highlight.js 许可
  music/                     # 程序生成的测试音轨
scripts/
  verify-video.ts            # FFprobe、完整解码、音画时长
  test-export.ts             # HTTP 取消、重试、音乐与下载
  render-with-metrics.ts     # 压力渲染耗时与工作集采样
```

核心依赖规则保持不变；字体通过 `@fontsource` 包本地打包，不在运行时请求 Google Fonts。验收脚本直接覆盖真实渲染与 HTTP 流程，不另设与单元测试混合的 e2e 目录。

## 4. 核心领域模型

### 4.1 Message

```ts
type Role = "user" | "assistant";

type Message = {
  id: string;             // m001…，由顺序确定，不用随机 UUID
  ordinal: number;        // 从 1 开始，供范围选择
  role: Role;
  sourceText: string;     // 保留角色标记后的原始内容
};
```

### 4.2 ContentBlock

```ts
type ContentBlock =
  | {
      id: string;
      messageId: string;
      kind: "paragraph";
      text: string;
      ordinal: number;
    }
  | {
      id: string;
      messageId: string;
      kind: "code";
      text: string;
      language: string | null;
      lineCount: number;
      ordinal: number;
    };
```

首版一个 block 可以包含多个普通 Markdown 行； fenced code 独立成块。未闭合围栏按 CommonMark 习惯延伸到消息末尾，不联网、不猜测其他平台格式。空消息在解析 seam 报带行号的错误。

### 4.3 PlaybackConfig

```ts
type PlaybackConfig = {
  fps: 30;
  globalSpeed: number;          // > 0；默认 1
  textCharactersPerSecond: number;
  codeLinesPerSecond: number;
  minimumMessageHoldSeconds: number;
  minimumBlockHoldSeconds: number;
  scrollSeconds: number;
  startMessageId: string | null; // null 表示第一条
  endMessageId: string | null;   // null 表示最后一条
  messageSpeedOverrides: Record<string, number>;
};
```

速度只改变时间预算，不修改原文。实际实现可给速度、CPS 等设置明确安全范围，拒绝 `NaN`、无穷、零或负值。

### 4.4 TimelineEvent

```ts
type TimelineEvent = {
  id: string;
  messageId: string;
  blockId: string;
  kind: "paragraph" | "code";
  appearFrame: number;
  revealEndFrame: number;
  holdEndFrame: number;
  scrollStartFrame: number;
  scrollEndFrame: number;
};
```

- `appearFrame`：块开始出现。
- `revealEndFrame`：当前段落或代码块揭示结束。
- `holdEndFrame`：阅读停留结束。
- `scrollStartFrame` / `scrollEndFrame`：滚动目标生效的时间窗口。
- 时间线只保存目标 `blockId`，不把 DOM 像素测量泄漏进 core。
- `ChatViewport` 根据本地字体加载后的实际布局解析滚动像素；这属于 Remotion adapter 的 implementation。

### 4.5 Timeline

```ts
type Timeline = {
  fps: 30;
  durationInFrames: number;
  estimatedSeconds: number;
  events: TimelineEvent[];
  warnings: TimelineWarning[];
};
```

`buildTimeline` 是确定性纯函数：相同消息、块和配置必须返回相同结果；不读取系统时间、网络、随机数、DOM 或文件。

## 5. 公共 interface 与测试 seam

用户已确认以下四个 seam。单元测试与真实 caller 使用同一 interface，不测试私有 helper。

### 5.1 `parseConversation(source: string): ParseResult`

**负责：**角色标记、多行、代码围栏原文保留、稳定 ID、带行号错误。
**能捕获：**角色错位、内容丢失、空消息、输入前垃圾文本。
**不能捕获：**各平台私有导出兼容、Markdown 视觉效果。

### 5.2 `blockizeMessages(messages: Message[]): ContentBlock[]`

**负责：**段落与 fenced code 分块、语言标记、代码行统计。
**能捕获：**代码被误拆、未闭合围栏、块顺序变化。
**不能捕获：**第三方 Markdown 解析器内部行为、浏览器换行像素。

### 5.3 `buildTimeline(input): Timeline`

**负责：**范围过滤、速度、显示/停留、滚动时间窗口、总帧数和软时长警告。
**能捕获：**帧计算错误、顺序不确定、预览/导出时长分歧、超限时行为变化。
**不能捕获：**真实滚动抖动、字体缺失、最终 MP4 损坏。

### 5.4 `validateExportOptions(input): ExportValidation`

**负责：**1080p/16:9、fps、范围、音乐引用、速度、两分钟软限制与显式放宽确认。
**能捕获：**非法参数、缺失确认、无效范围。
**不能捕获：**实际导出失败、音视频不同步；这些由端到端测试负责。

## 6. 时间线、输入与布局协作

时间线和布局分离，避免为了得到像素高度把 DOM 依赖引入纯函数：

1. Core 根据内容数量、角色速度、全局倍率和单条覆盖生成确定性事件。
2. 用户消息在最后一条内容块结束时才视为“发送完成”；此前只在 composer 中按源码前缀显示，发送后才进入对话气泡。
3. 所有已出现的消息都保留在 DOM 中，不使用 `.slice()` 删除历史；用户和助手分别使用独立的文字速度，代码速度单独计算。
4. 内容列在可阅读区域绝对底部对齐，旧消息随内容增长自然离开视窗，不使用隐藏测量树、原生 scrollTop 或全对话 transform。
5. composer 使用固定的底部偏移，确保最后的代码块与输入框不重叠；预览与最终渲染共用相同布局和帧数据。

不引入异步字体回调或滚动状态接口。可阅读性由普通帧、长消息帧和最终帧的实际截图验证，而不是假定 CSS 行为。

### 6.1 竖屏 composition

- `MobileConversationComposition` 使用 1080×1920 坐标系，前 60 帧显示原始用户问题的大字开场，之后进入原生聊天。
- 横竖屏通过 `useConversationPlayback` 共享消息出现、用户输入、历史可见性和角色速度逻辑，不复制时间线。
- 服务端按 `format` 选择 `ConversationVideo` 或 `MobileConversationVideo`，并校验对应分辨率。
- 工作台默认竖屏预览，横屏作为可切换输出，不把桌面布局直接裁切成竖屏。

## 7. Markdown 与不可信输入

- 默认不启用原始 HTML。
- 不渲染远程图片、远程字体、远程音乐或任意 CSS URL。
- 超宽代码自动换行，续行缩进；不做横向自动滚动。
- 长链接使用 `overflow-wrap: anywhere`。
- 普通段落按字符持续输出并保留行内格式；代码按源码前缀生成，不逐行裁切。
- 文件大小、消息数、单消息长度和音乐大小设置显式上限，避免本机资源被意外耗尽。

## 8. 本地音乐

- 浏览器预览使用用户选择文件的 `ObjectURL`。
- CLI 代表性测试只使用本地测试资产路径。
- 后期导出服务把音乐复制到受控临时目录，渲染结束后清理。
- 不接受远程 URL，不把 `blob:` URL 当作可跨 Headless Chrome 进程使用的资产。
- 无音乐与有音乐必须共用视频时间线；音乐只负责音量、循环或截断。

## 9. 本地导出服务（后置）

- 默认只监听 `127.0.0.1`，不暴露到局域网。
- 完整校验请求，不信任浏览器传来的路径。
- 首版单任务，明确忙碌状态，避免并发渲染耗尽内存。
- 支持进度、错误、取消与取消后重试。
- 导出到用户明确选择的本机目录；支持中文和空格路径。
- 临时文件按任务隔离，成功、失败和取消都有清理路径。

## 10. 验收架构

### 单元测试

只覆盖四个已确认 seam，以独立构造的已知样例为预期，不用与 implementation 相同的公式重新生成预期值。

### 真实渲染验收

1. FFprobe：编码、分辨率、fps、帧数、像素格式、音轨和时长。
2. FFmpeg 全片解码：不允许损坏帧。
3. 固定时间点抽帧：与 Player 截图对比，不用编码 I-frame 代替业务时间点。
4. 重复渲染：比较时间线、关键画面和音画结尾，不要求 MP4 字节一致。
5. 中文/空格路径、取消后重试、断网、无音乐/有音乐。
6. 记录两分钟压力片段的渲染耗时与峰值内存；首轮数据未出前不承诺性能。

## 11. 非目标与变更触发器

首版明确不做：AI 摘要、配音、数字人、OCR、PDF、平台导出适配、多模板、云渲染、多人协作、专业时间线和桌面安装包。

只有代表性片段证明以下问题无法通过当前 adapter 解决时，才考虑更深的布局重构：

- 块级事件仍无法稳定表达长消息；
- 字体加载后的测量无法形成稳定快照；
- 预览与导出在同一输入下持续出现可见差异；
- 滚动必须升级为独立焦点相机才能保持可读性。

不得因为“以后可能需要”而提前引入插件系统、通用动画 DSL 或数据库。
