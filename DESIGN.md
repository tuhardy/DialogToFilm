---
name: "对话成片"
description: "安静、精确的本地对话视频工作台与 1080p 原文回放视觉系统。"
colors:
  night-bg: "#101915"
  panel: "#14221b"
  message: "#17251d"
  user-message: "#1b3024"
  control: "#1d2d23"
  player: "#0d1511"
  input: "#0f1913"
  border: "#2b3b31"
  border-strong: "#42564a"
  text: "#e4e9df"
  muted: "#a9baae"
  subtle: "#8ea395"
  accent: "#72b99a"
  accent-hover: "#91cbb0"
  accent-soft: "#9fd5b8"
  measure: "#bce4ce"
  warning: "#d3a657"
  error: "#e39a8c"
typography:
  display:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.4
  headline:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    letterSpacing: "0.02em"
  title:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.01em"
  panel-title:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.75
  support:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.6
  control:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.2
  control-strong:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
  field-value:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "11px"
    fontWeight: 400
  video-body:
    fontFamily: "Noto Sans SC, Segoe UI Emoji, sans-serif"
    fontSize: "27px"
    fontWeight: 400
    lineHeight: 1.72
  code:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "21px"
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
    letterSpacing: "0.06em"
rounded:
  registration: "2px"
  sm: "4px"
  md: "5px"
  lg: "6px"
  xl: "8px"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  video-gutter: "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.night-bg}"
    typography: "{typography.control-strong}"
    rounded: "{rounded.md}"
    padding: "8px 13px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.night-bg}"
    typography: "{typography.control-strong}"
    rounded: "{rounded.md}"
    padding: "8px 13px"
  button-secondary:
    backgroundColor: "{colors.control}"
    textColor: "{colors.text}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "8px 13px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "0"
    height: "36px"
    width: "36px"
  conversation-input:
    backgroundColor: "{colors.input}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "14px"
    width: "100%"
  settings-select:
    backgroundColor: "{colors.night-bg}"
    textColor: "{colors.text}"
    typography: "{typography.field-value}"
    rounded: "{rounded.md}"
    padding: "0 28px 0 9px"
    height: "36px"
    width: "100%"
  work-panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    padding: "18px"
  app-header:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    typography: "{typography.title}"
    padding: "0 20px"
    height: "56px"
    width: "100%"
  preview-badge:
    backgroundColor: "transparent"
    textColor: "{colors.measure}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 7px"
  player-frame:
    backgroundColor: "{colors.player}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    width: "100%"
  message-assistant:
    backgroundColor: "{colors.message}"
    textColor: "{colors.text}"
    typography: "{typography.video-body}"
    rounded: "{rounded.xl}"
    padding: "8px 28px"
  message-user:
    backgroundColor: "{colors.user-message}"
    textColor: "{colors.text}"
    typography: "{typography.video-body}"
    rounded: "{rounded.xl}"
    padding: "8px 28px"
---

# Design System: 对话成片

## Overview

**Creative North Star: "夜间标本登记册"**

这个系统像夜间核对样本一样工作：安静、精确、低噪声。工作台保留熟悉的产品控件，让输入、参数、预览和导出都可预期；视频内部则用标本编号、细边框和当前块取景标记建立阅读秩序。视觉注意力只属于当前阅读块，其余区域保持可追溯而不争夺注意。

深绿哑光表面、冷灰白文字与氧化绿当前态构成主语言，琥珀只承担警告。界面采用紧凑密度与平面分层，不使用营销化陈列、玻璃拟态或装饰渐变；预览的唯一结构性投影用于把成片从工作台中托起。组件哲学是 restrained and precise：状态明确，动作直接，装饰让位于原文、测量和共享块级时间线。

**Key Characteristics:**
- 深绿哑光底、冷灰白正文、氧化绿当前态与琥珀警告。
- Noto Sans SC 负责语言，JetBrains Mono 负责代码、编号和测量。
- 56px 顶栏与桌面三列工作台，窄屏按预览、输入、设置堆叠。
- 8px 主圆角、细边框和平面分层，仅预览使用柔和偏移阴影。
- 仅当前内容块显示取景标记，滚动与显现由共享块级时间线确定。

## Colors

色板以低亮度绿灰为底，氧化绿标记动作与当前态，浅薄荷绿保留给测量和焦点，警告与错误有明确而有限的语义。

### Primary
- **Oxidized Green**（`{colors.accent}`）：主按钮、用户头像、当前块轮廓与取景角标；它是“当前”和“可执行”的共同信号。
- **Hover Oxidized Green**（`{colors.accent-hover}`）：主按钮悬停，仅提高明度，不改变色相或添加光效。
- **Focus Mint**（`{colors.accent-soft}`）：键盘焦点、有效解析、链接与部分语法的清晰高亮。

### Secondary
- **Measurement Mint**（`{colors.measure}`）：时长、参数输出、本地状态和预览格式标记；配合等宽字体表达可核对的数据。

### Tertiary
- **Warning Amber**（`{colors.warning}`）：超时长警告、警告数值与省略资源提示，不承担普通强调。
- **Recovery Coral**（`{colors.error}`）：解析错误、导出错误和清空按钮悬停；错误文案必须指向恢复动作。

### Neutral
- **Night Registry Green**（`{colors.night-bg}`）：页面、视频舞台和深色控件基底。
- **Matte Panel Green**（`{colors.panel}`）：顶栏、工作面板、导出面板及视频头尾栏。
- **Assistant Specimen Green**（`{colors.message}`）：助手消息容器，与页面保持低对比分层。
- **User Specimen Green**（`{colors.user-message}`）：用户消息容器，略亮于助手消息但不等同于当前态。
- **Control Moss**（`{colors.control}`）：次级按钮的静止背景。
- **Deep Projection Green**（`{colors.player}`）：预览框与代码块的深层背景。
- **Input Night Green**（`{colors.input}`）：原文输入区， caret 使用主强调色。
- **Registry Border / Strong Registry Border**（`{colors.border}` / `{colors.border-strong}`）：分隔线、卡片边界与输入控件边界；不使用发光边线。
- **Cool Off-White**（`{colors.text}`）：正文与主要标题。
- **Muted Sage / Quiet Sage**（`{colors.muted}` / `{colors.subtle}`）：说明文字、测量标签、占位符和次要编号。

### Named Rules
**The Current-State Green Rule.** 氧化绿只标记主动作、当前阅读块、焦点与有效状态；同一时刻只有一个内容块可以携带当前态取景标记。

## Typography

**Display Font:** Noto Sans SC（Segoe UI Emoji、sans-serif 回退）
**Body Font:** Noto Sans SC（Segoe UI Emoji、sans-serif 回退）
**Label/Mono Font:** JetBrains Mono（monospace 回退）

**Character:** 中文无衬线保持原文温和、清楚的可读性；等宽字体只承担代码、消息编号、格式、帧率、时长和参数测量。两种字体通过角色而不是装饰形成对比，字重集中在 400、500、600。

### Hierarchy
- **Display**（700，32px，1.4）：视频内 Markdown 内容标题，不是营销大标题。
- **Headline**（600，30px，0.02em）：1080p 视频的“对话记录”标题。
- **Title**（600，18px，1，0.01em）：56px 顶栏中的产品名。
- **Panel Title**（600，15px，1.35）：输入、预览与设置面板标题。
- **Body**（400，13px，1.75）：对话原文输入与长段 UI 文本。
- **Support**（400，12px，1.6）：说明、状态和警告；保持紧凑而可扫描。
- **Control / Primary Control**（500 / 600，12px，1.2）：次级与主要按钮文字。
- **Field Value**（400，11px）：选择框等紧凑字段值。
- **Video Body**（400，27px，1.72）：1920×1080 成片中的段落与列表，允许长中文自然换行。
- **Code**（400，21px，1.65）：成片代码块；行内代码随上下文使用 0.88em。
- **Measure**（500，25px）：预估成片时长等主测量值。
- **Label**（400，11px，0.06em）：版本、字符数、格式徽章和参数输出；消息编号在视频中使用 14px。

### Named Rules
**The Two-Voice Rule.** Noto Sans SC 负责所有连续语言，JetBrains Mono 负责代码与测量；不要用等宽字体排正文，也不要为营销层级增加展示字体。

## Layout

宽屏工作台位于固定 56px 顶栏之下，采用 360px 输入列、最小 420px 的流体预览列和 300px 设置列；三列间距与页面内边距均为 16px，预览保持 16:9，导出紧跟其下。1240px 及以下收窄为 320px / 流体 / 270px，并将 gutters 与页面内边距缩为 12px。1020px 及以下变为两列，预览独占首行，输入与设置位于第二行。680px 及以下改为纵向堆叠，顺序固定为预览、输入、设置，页面内边距 10px，最小页面宽度 320px。

工作面板默认内边距 18px，在紧凑桌面降至 15px；常规控件高度 36px，主要纵向节奏使用 8、12、16、20、24px。视频舞台是独立的 1920×1080 坐标系：92px 头栏、54px 尾栏、64px 左右阅读 gutter，消息最大宽度 1500px，消息正文相对身份行缩进 48px。工作台响应式变化不能改变成片内部排版。

## Elevation & Depth

系统以平面 tonal layering 为主：背景、面板、输入、消息和代码块通过明度与 1px 边界区分。唯一结构性投影属于预览框，用来确认“这里承载成片”；输入焦点环是状态反馈，不是悬浮装饰。

### Shadow Vocabulary
- **Preview Structural Shadow**（`box-shadow: 0 16px 40px #00000038`）：仅用于有偏移、柔和的成片预览外框。
- **Input Focus Ring**（`box-shadow: 0 0 0 2px #101915, 0 0 0 4px #72b99a55`）：仅用于原文输入聚焦，配合绿色边界；其他交互元素使用 2px 浅色 outline 与 3px offset。

### Named Rules
**The Flat Registry Rule.** 面板和消息默认保持平面；阴影只服务预览的结构层级与输入焦点，不为卡片悬停、装饰发光或营销深度增加新阴影。

## Shapes

面板、预览框和消息容器使用温和的主圆角（8px）；输入与代码块略收紧（6px），按钮、选择框、警告与进度条使用 5px，徽章和行内代码使用 4px。当前块轮廓使用近乎直角的 2px，16px 取景角标向外偏移 9px，以制版标记而不是发光卡片表达当前态。

头像与强调色样本是明确的圆形例外；产品标记使用 5px 圆角。边界以 1px 细线为主，选中样本使用 2px 内边界加 1px 外轮廓。所有消息、代码与预览都裁剪溢出并允许长内容换行，不使用横向滚动作为视觉特效。

## Components

### Buttons
- **Shape:** 紧凑矩形，轻微圆角（5px），最小高度 36px，水平内边距 13px。
- **Primary:** 氧化绿底、深绿文字、600 字重；悬停切换到较亮的同色系绿色，160ms ease 过渡背景、边框和文字颜色。
- **Secondary / Ghost / Icon:** 次级按钮采用 Control Moss 底和强边界；图标按钮为 36×36px 透明底，清空动作的悬停转为 Recovery Coral。文字按钮无底色，只改变文字明度。
- **Focus / Disabled:** 全局键盘焦点为 2px Focus Mint outline、3px offset；禁用态保持原色并降至 0.45 不透明度，不改变布局。

### Chips
- **Style:** 预览比例徽章使用透明底、1px 强边界、4px 圆角和 Measurement Mint 等宽文字。
- **State:** 它是格式测量标记而非筛选器，不添加选中填充或胶囊造型。

### Cards / Containers
- **Corner Style:** 工作面板与导出面板使用 8px 主圆角。
- **Background:** Matte Panel Green；输入、预览与代码使用更深的独立底色。
- **Shadow Strategy:** 工作面板无阴影；仅预览外框使用 Preview Structural Shadow。
- **Border / Padding:** 1px Registry Border，默认 18px 内边距；导出面板为 14px 16px，并在窄屏改为正常文档流。

### Inputs / Fields
- **Style:** 原文输入使用 Input Night Green、1px 强边界、6px 圆角、14px 内边距与 13px/1.75 正文；桌面高度由视口计算，最小 360px。
- **Focus:** 边界转氧化绿并出现双层焦点环；选择框为 36px 高，range 使用原生控件与氧化绿 accent。
- **Error / Disabled:** 解析失败时输入边界转 Recovery Coral，状态区逐行给出可恢复错误；禁用按钮使用统一透明度规则。

### Navigation
- **Style:** 顶栏固定高度 56px，Matte Panel Green 底和 1px 下边界，左右内边距 20px。
- **Typography:** 左侧为 28px 产品标记、18px 产品名和等宽 MVP 标签；右侧为本地处理状态与细分隔线。
- **Responsive:** 680px 以下左右内边距缩至 14px并隐藏版本标签；紧凑桌面隐藏次要本地状态，不换行、不变成营销导航。

### Active Content Block
当前内容块通过 1px、68% 氧化绿 outline（8px offset）与顶部两个 16px 取景角标识别，圆角仅 2px。显现由共享事件进度驱动：clip-path 的底部裁切随进度收束、透明度从 0.35 到 1、位移从 8px 到 0；滚动在同一时间线事件内插值。文字与代码都按当前块的 reveal 进度显现，代码保持块级换行与续行缩进，长内容只在需要时纵向跟随。成片强调色可由用户切换，默认使用氧化绿；这些可选色只改变成片，不扩展工作台的基础色板。

### Export and Progress
导出面板与预览保持同宽，左侧是本地 MP4 摘要，右侧是主动作。渲染时动作区变为低高度进度轨（34px），深绿填充通过 scaleX 在 200ms ease 内更新，文字始终位于填充之上；成功、取消与失败消息位于面板底部，以细分隔线和语义色区分。

## Do's and Don'ts

### Do:
- **Do** 在宽屏保留 56px 顶栏、360px / 流体 / 300px 三列与 16px gutters，在 680px 以下按预览、输入、设置堆叠。
- **Do** 使用 Noto Sans SC 排连续语言，使用 JetBrains Mono 排代码、编号、格式、时长和参数。
- **Do** 让取景轮廓与角标只属于当前内容块，并让显现和滚动读取同一份块级时间线。
- **Do** 以深绿明度层级和 1px 边界组织表面，仅给预览保留 0 16px 40px 的柔和结构阴影。
- **Do** 让琥珀只承担警告，让错误文本同时说明恢复方式。
- **Do** 保持 1920×1080 成片排版独立于工作台响应式布局，长文与代码自然换行。

### Don't:
- **Don't** 添加营销 hero、玻璃拟态、装饰渐变或与操作无关的视觉宣传层。
- **Don't** 同时高亮多个阅读块，或把氧化绿扩散成无语义的大面积装饰。
- **Don't** 把工作台变成带轨道与剪辑手柄的专业时间线编辑器。
- **Don't** 用胶囊圆角替换 8px 主圆角；圆形只留给头像和强调色样本。
- **Don't** 为普通卡片增加硬偏移阴影、悬浮投影或装饰光晕。
- **Don't** 让预览与导出各自推算动画，或用横向自动滚动展示超宽代码。
