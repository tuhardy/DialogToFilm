---
name: "对话成片"
description: "浅色、精简、适度卡通化的本地对话视频工作台与 1080p 逐字回放视觉系统。"
colors:
  canvas: "#f5f6f8"
  surface: "#ffffff"
  sidebar: "#f7f8fb"
  control: "#f7f8fa"
  border: "#e3e5eb"
  border-strong: "#d3d7df"
  text: "#292d36"
  muted: "#717887"
  quiet: "#68707d"
  accent: "#5962b8"
  accent-hover: "#4f59aa"
  focus: "#8790e3"
  video-accent: "#5F68C5"
  user-bubble: "#e7f0fc"
  user-ink: "#263a53"
  inline-code-bg: "#f0f1f5"
  code-ink: "#343947"
  measure: "#5962a9"
  link: "#5275a5"
  success: "#527b65"
  warning: "#a5752d"
  error: "#b95f54"
typography:
  display:
    fontFamily: "Noto Serif SC, Songti SC, serif"
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.45
  headline:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.45
  title:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1
  video-brand:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    letterSpacing: "-0.2px"
  video-ui:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "15px"
    fontWeight: 400
  panel-title:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.35
  video-body:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
  body:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.75
  support:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.6
  control:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.2
  control-strong:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
  field-value:
    fontFamily: "Segoe UI, Microsoft YaHei, Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "11px"
    fontWeight: 400
  code:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
  measure:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "25px"
    fontWeight: 500
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.03em"
rounded:
  inline-code: "5px"
  badge: "6px"
  control-sm: "7px"
  control: "8px"
  input: "9px"
  nav: "10px"
  avatar: "11px"
  panel: "12px"
  code: "14px"
  bubble: "20px"
  user-bubble: "20px 20px 6px 20px"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  field: "14px"
  md: "16px"
  panel: "18px"
  lg: "20px"
  xl: "24px"
  topbar-gutter: "28px"
  message-gap: "30px"
  video-top: "36px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.control-strong}"
    rounded: "{rounded.control}"
    padding: "8px 13px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.surface}"
    typography: "{typography.control-strong}"
    rounded: "{rounded.control}"
    padding: "8px 13px"
  button-secondary:
    backgroundColor: "{colors.control}"
    textColor: "{colors.text}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "8px 13px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0"
    height: "36px"
    width: "36px"
  conversation-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.input}"
    padding: "14px"
    width: "100%"
  settings-select:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.field-value}"
    rounded: "{rounded.control-sm}"
    padding: "0 28px 0 9px"
    height: "36px"
    width: "100%"
  work-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "18px"
  app-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.title}"
    padding: "0 20px"
    height: "56px"
    width: "100%"
  preview-badge:
    backgroundColor: "{colors.surface}"
    textColor: "#6f79a8"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "4px 7px"
  player-frame:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    width: "100%"
  video-new-chat:
    backgroundColor: "{colors.surface}"
    textColor: "#454957"
    typography: "{typography.video-ui}"
    rounded: "{rounded.panel}"
    padding: "0 13px"
    height: "42px"
    width: "100%"
  video-message-user:
    backgroundColor: "{colors.user-bubble}"
    textColor: "{colors.user-ink}"
    typography: "{typography.video-body}"
    rounded: "{rounded.user-bubble}"
    padding: "14px 18px"
  video-message-assistant:
    backgroundColor: "transparent"
    textColor: "#272a33"
    typography: "{typography.video-body}"
    padding: "0"
    width: "100%"
  video-code-block:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.code-ink}"
    typography: "{typography.code}"
    rounded: "{rounded.code}"
    padding: "18px 20px"
    width: "100%"
  video-composer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.quiet}"
    rounded: "{rounded.bubble}"
    padding: "0 18px"
    height: "60px"
    width: "min(760px, calc(100% - 64px))"
---

# Design System: 对话成片

## Overview

**Creative North Star: "轻巧对话纸页"**

系统把复杂的本地渲染流程收进一张明亮、熟悉的对话纸页：工作台负责输入、参数、预览和导出，成片则只呈现通用 AI 对话。白色与浅中性色构成大部分面积，靛蓝紫标记主动作，浅蓝用户气泡与淡紫助手头像提供轻微卡通感；信息层级依靠留白、细边界和少量柔和结构阴影，而不是深色主题或装饰性框架。

视觉性格是精简、亲近、精巧，但不复制任何具体聊天产品的品牌外观。手机端采用 C 开场 + A 正文：先用原始用户问题做 2 秒大字开场，再进入 9:16 原生聊天。工作台保留可核对的参数与状态；1080p 对话画面取消消息编号、取景框和性能读数，让逐字符文字、行内格式与代码成为主角。用户消息先在悬浮 composer 中逐字输入，发送后才进入对话；完整历史在中央列底部自然对齐，阅读不被多余 chrome 打断。

**Key Characteristics:**
- 白色内容面、浅灰工作台与淡灰蓝侧栏，靛蓝紫只承担动作和当前态。
- Segoe UI / Microsoft YaHei / Noto Sans SC 系统栈负责连续语言，JetBrains Mono 只负责代码与测量。
- 桌面三列工作台；成片内为 264px 侧栏与居中 760px 对话列。
- 8–14px 控件和面板圆角，20px 气泡与 composer；用户气泡右下收至 6px。
- 普通文本逐字符输出并保留行内格式，代码按源码前缀生成；用户与助手速度可分别调整，完整历史自然推进。
- 手机端采用 C 开场 + A 正文，1080×1920 独立构图，正文 48px、代码 40px；前两条消息从顶部开始，避免早期大片空白。

## Colors

色板以白色和冷中性色建立亮度，以低饱和靛蓝紫统一两个表面；浅蓝只属于用户发言，语义色保持克制且可辨认。

### Primary
- **Workbench Indigo**（`{colors.accent}`）：导出主按钮、range 当前值和输入 caret；它表示可执行动作，不大面积铺底。
- **Pressed Indigo**（`{colors.accent-hover}`）：主按钮悬停，仅加深同一色相。
- **Focus Periwinkle**（`{colors.focus}`）：全局键盘焦点 outline，保持清晰但不制造发光效果。
- **Conversation Indigo**（`{colors.video-accent}`）：视频默认强调色，用于当前导航、助手 Bot、光标与语音按钮；可由用户切换为已提供的另外三种颜色。

### Secondary
- **Pale User Blue**（`{colors.user-bubble}`）：右侧用户消息气泡，与白色助手正文形成角色区分。
- **User Blue Ink**（`{colors.user-ink}`）：浅蓝气泡中的正文，保证阅读对比。
- **Measurement Indigo**（`{colors.measure}`）：工作台预估时长数值，仅用于可核对测量。
- **Quiet Link Blue**（`{colors.link}`）：成片中的行内链接，配合下划线而不是额外徽章。

### Tertiary
- **Confirmed Green**（`{colors.success}`）：有效解析和导出成功状态。
- **Duration Amber**（`{colors.warning}`）：超时长警告及对应测量值，不承担普通强调。
- **Recovery Coral**（`{colors.error}`）：解析、上传、导出错误与清空动作悬停；错误信息指向恢复操作。

### Neutral
- **Cool Workbench Canvas**（`{colors.canvas}`）：工作台页面与视频代码块背景。
- **Paper White**（`{colors.surface}`）：顶栏、面板、输入、预览、成片主区和 composer。
- **Sidebar Mist**（`{colors.sidebar}`）：成片 264px 导航侧栏。
- **Soft Control Gray**（`{colors.control}`）：次级按钮静止背景。
- **Hairline / Strong Hairline**（`{colors.border}` / `{colors.border-strong}`）：面板边界、分隔线、输入与选择控件边界。
- **Slate Ink**（`{colors.text}`）：工作台正文和标题。
- **Muted Slate / Quiet Slate**（`{colors.muted}` / `{colors.quiet}`）：说明、占位符、图标、助手身份和 composer 提示。
- **Inline Code Mist / Code Slate**（`{colors.inline-code-bg}` / `{colors.code-ink}`）：行内代码底色和代码块正文。

### Named Rules
**The Two-Accent Rule.** 工作台主动作使用 Workbench Indigo，成片默认使用 Conversation Indigo；二者保持同一冷紫家族但不互相替换，用户浅蓝气泡不变成第三种行动按钮色。

## Typography

**Display Font:** Noto Serif SC（Songti SC、serif 回退）
**Body Font:** Segoe UI（Microsoft YaHei、Noto Sans SC、Segoe UI Emoji、sans-serif 回退）
**Label/Mono Font:** JetBrains Mono（monospace 回退）

**Character:** A 正文使用系统无衬线栈，让中文、English 与 Emoji 自然混排；C 开场单独使用 Noto Serif SC 形成大字展示声音。正文以 400 为主，标题和动作集中在 500、600；等宽字体仅提供代码与参数测量的对齐感。

### Hierarchy
- **Display / Headline**（600，23px / 21px，1.45）：成片内 Markdown 一级、二级标题；三级标题为 18px。
- **Title**（600，18px，1）：56px 工作台顶栏产品名。
- **Video Brand**（600，19px，-0.2px）：成片侧栏通用 AI 身份。
- **Video UI**（400，15px）：新对话动作与三条侧栏导航。
- **Panel Title**（600，15px，1.35）：输入、预览与设置等工作台面板标题。
- **Video Body**（400，17px，1.75）：成片消息、段落与列表；对话列最大宽度 760px。
- **Body**（400，13px，1.75）：原文输入与一般工作台文本。
- **Support**（400，12px，1.6）：说明、状态、字段标签与警告。
- **Control / Primary Control**（500 / 600，12px，1.2）：按钮和紧凑操作。
- **Field Value**（400，11px）：原生选择框等紧凑字段。
- **Code**（400，15px，1.65）：成片代码块；行内代码为上下文的 0.88em。
- **Measure / Label**（500，25px / 400，11px，0.03em）：时长、格式、字符数和参数输出。

### Named Rules
**The Language-and-Measure Rule.** 连续语言始终使用系统无衬线栈；JetBrains Mono 只用于代码、字符数、格式、帧率、时长与参数输出，不用来制造科技风正文或编号系统。

## Layout

宽屏工作台位于 56px 顶栏下，采用 360px 输入列、最小 420px 的流体预览列和 300px 设置列；列间距与页面内边距为 16px，预览保持 16:9，导出紧跟其下。1240px 及以下收窄为 320px / 流体 / 270px，gutter 缩至 12px；1020px 及以下改为两列，预览独占首行，输入与 280px 设置列位于第二行；680px 及以下按预览、输入、设置纵向堆叠，页面内边距 10px，最小页面宽度 320px。

成片是独立、固定的 1920×1080 坐标系，不跟随工作台重排。GenericChat 使用 264px 侧栏与流体主区，顶栏高 60px；对话和 composer 均为 `min(760px, 100% - 64px)` 宽并水平居中。阅读区从顶栏下方开始，上内边距 36px、底部留白 160px；完整历史内容列以绝对定位锚定在可阅读区底部 110px，消息间距 30px。composer 距底部 24px、高 60px。窄屏工作台通过整体缩放 16:9 预览展示这套成片构图；成片样式自身没有额外的窄屏断点。

常规工作台控件高 36px，纵向节奏主要来自 8、12、14、16、18、20、24px。成片侧栏内边距为 18px 14px 16px，顶栏左右 gutter 为 28px；代码块间距 18px，列表项间距 4px。

### 移动自媒体构图

手机端默认使用 1080×1920 的独立 composition：前 60 帧为原始用户问题的大字开场，字号按内容长度取 46–72px，之后进入原生聊天。竖屏正文 48px、代码 40px，左右边距 64px，用户气泡最大 82%，不再保留桌面侧栏。composer 距底部 64px、高 112px；完整历史列绝对定位于可阅读区底部 220px，前两条消息先置顶展示，后续自然底部对齐。横竖屏通过 `useConversationPlayback` 共享时间线和输入状态，竖屏不是桌面画面的裁切版本。

## Elevation & Depth

系统采用浅色调分层、1px 细边界与柔和结构阴影的混合方式。工作台面板、成片侧栏和消息正文主要保持平面；阴影只托起预览、composer、新对话按钮和用户气泡，透明度很低，不使用硬偏移或霓虹光晕。

### Shadow Vocabulary
- **Preview Structural Shadow**（`box-shadow: 0 12px 32px #30364d12`）：将成片预览从工作台画布中轻轻托起。
- **Composer Structural Shadow**（`box-shadow: 0 8px 28px #333a5512`）：让固定 composer 与阅读层分离。
- **User Bubble Shadow**（`box-shadow: 0 2px 6px #2f4b6d08`）：给用户气泡一层极轻的纸面厚度。
- **New Chat Shadow**（`box-shadow: 0 2px 6px #34364c06`）：新对话按钮的轻微结构性提升。
- **Input Focus Ring**（`box-shadow: 0 0 0 3px #5962b818`）：原文输入聚焦状态；其他交互元素使用 2px Focus Periwinkle outline 与 3px offset。

### Named Rules
**The Soft Structure Rule.** 阴影只解释预览、悬浮输入和轻微交互层级；不为普通面板、助手正文或代码块添加悬浮投影，也不使用硬偏移阴影。

## Shapes

按钮以 8px 圆角为主，选择框与进度轨为 7px，输入为 9px，工作面板和预览为 12px。成片导航、头像和新对话按钮在 10–12px 之间变化，代码块为 14px，composer 为 20px；用户气泡使用 20px 主圆角并把右下收至 6px，以轻微不对称表达方向。强调色样本是 50% 圆形例外。

边界以 1px 为主，焦点使用 2px outline。代码、长链接与消息正文自然换行，代码块裁剪溢出而不横向自动滚动。图标采用实际使用的简洁 Lucide 线性图形，尺寸集中在 16–20px，与文字基线对齐，不添加独立图标字库。

## Components

### Buttons
- **Shape:** 紧凑、轻圆角矩形（8px），最小高度 36px，内边距 8px 13px。
- **Primary:** Workbench Indigo 底、白字、600 字重；悬停切换 Pressed Indigo，背景、边框和文字颜色以 160ms ease 过渡。
- **Secondary / Icon:** 次级按钮使用 Soft Control Gray 与强边界；图标按钮为 36×36px 透明底，清空动作悬停转为浅错误底色。
- **Video Actions:** 新对话按钮高 42px、12px 圆角并带极轻阴影；语音按钮为 34×34px、12px 圆角的 Conversation Indigo 实色动作。
- **Focus / Disabled:** 键盘焦点为 2px outline、3px offset；禁用态保持布局并降至 0.45 不透明度。

### Chips
- **Style:** 16:9 预览徽章为白底、1px 边界、6px 圆角与 11px 等宽文字。
- **State:** 它是非交互格式标记，不添加筛选、选中填充或胶囊造型。

### Cards / Containers
- **Corner Style:** 工作面板、导出面板与预览外框使用 12px 圆角。
- **Background:** Paper White；页面使用 Cool Workbench Canvas。
- **Shadow Strategy:** 普通面板无阴影；预览外框使用 Preview Structural Shadow。
- **Border / Padding:** 1px Hairline，工作面板默认 18px 内边距；导出面板为 14px 16px。

### Inputs / Fields
- **Style:** 原文输入为白底、1px 强边界、9px 圆角、14px 内边距和 13px/1.75 正文；桌面高度由视口计算，最小 360px。
- **Focus:** 边界转为浅紫并出现 3px 低透明焦点环；选择框高 36px、7px 圆角，range 使用主强调色。
- **Error / Disabled:** 解析失败时输入边界转浅珊瑚色，状态区逐行给出可恢复错误；禁用按钮使用统一透明度规则。

### Navigation
- **Workbench Header:** 固定高 56px，白底和 1px 下边界；左侧是 29px 产品标记、18px 产品名和 MVP 标签，右侧是本机状态。680px 以下隐藏版本标签并缩小水平内边距。
- **Conversation Sidebar:** 宽 264px、Sidebar Mist 底，包含通用 AI 身份、新对话、三条导航、三条最近记录与底部本地工作区。当前导航和 Bot 使用强调色的 12% 白色混合底，不使用深绿或编号。
- **Conversation Topbar:** 高 60px，白底、细下边界，左右 gutter 28px；只保留对话标题、分享与更多图标。

### Conversation Messages
用户消息靠右，最大宽度为对话列的 76%，使用 Pale User Blue、14px 18px 内边距和不对称 20px 气泡。助手消息不加气泡底板：31px 淡紫 Bot 与身份行在上，正文全宽展开，完成后显示复制、反馈和重试线性图标。

普通段落和列表按 Unicode 字符逐一显现，粗体、斜体、行内代码与链接在流式过程中保留格式；当前行显示 2px 宽强调色光标，以 16 帧为周期、前 8 帧可见。代码按源码字符前缀生成并保留换行、缩进和语法着色，不显示 Markdown 围栏。用户消息先在 composer 输入，发送后才进入气泡；助手消息按源码前缀输出，全部已出现历史保留在 DOM 中并自然底部对齐，不使用取景轮廓、当前块编号或独立滚动动画。

### Composer and Code
composer 固定于主区底部，高 60px、20px 圆角，白底、1px 边界和 Composer Structural Shadow；左侧为添加图标与提示，右侧为麦克风及强调色语音按钮。代码块采用 Cool Workbench Canvas、1px 浅边界、14px 圆角、18px 20px 内边距与 JetBrains Mono 15px/1.65；行内代码使用 Inline Code Mist、5px 圆角和 0.88em 字号。

### Export and Progress
导出面板与预览同宽，左侧为本地 MP4 摘要，右侧为主按钮。渲染时动作区变为 34px 高进度轨，浅紫填充通过 scaleX 在 200ms ease 内更新，文字保持在填充之上；成功、取消和失败消息位于细分隔线下方。

## Do's and Don'ts

### Do:
- **Do** 保留工作台 56px 顶栏和桌面三列结构，在 680px 以下按预览、输入、设置堆叠。
- **Do** 让成片保持 264px 侧栏、760px 中央列与 60px 悬浮 composer，并将完整历史自然底部对齐。
- **Do** 使用系统无衬线栈排连续语言，仅把 JetBrains Mono 用于代码与测量。
- **Do** 让普通文本逐字符输出并保留粗体、斜体、行内代码和链接，让代码按源码前缀生成并自然换行。
- **Do** 用白底、浅中性边界与低透明柔和阴影建立层级，用浅蓝用户气泡和淡紫 Bot 区分角色。
- **Do** 保持 1920×1080 成片排版独立于工作台响应式布局，预览与导出读取同一份时间线。

### Don't:
- **Don't** 恢复深绿主题、消息 M 编号、取景框或成片内性能指标。
- **Don't** 把参考聊天页面复刻成具体品牌 chrome，或增加营销 hero、宣传层和密集历史导航。
- **Don't** 给助手正文加厚重卡片，或让用户气泡与助手正文失去左右角色差异。
- **Don't** 用等宽字体排连续正文，或在 A 正文再引入另一套展示字体。
- **Don't** 为普通面板、助手正文或代码块增加硬偏移阴影、悬浮投影或装饰光晕。
- **Don't** 为节省空间直接删除历史消息、让预览与导出各自推算动画，或用横向自动滚动展示超宽代码。
