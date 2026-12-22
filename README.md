# 对话成片

在本机把带有 `用户：` / `助手：` 标记的已有对话生成适合手机自媒体的 9:16、1080×1920 H.264 MP4，也可切换 16:9、1920×1080 横屏。默认竖屏包含 2 秒原始用户问题大字开场和原生聊天正文。React + TypeScript + Remotion + Vite + Express；无 AI 调用、云渲染或在线字体。

详细设计见 [实现计划](docs/IMPLEMENTATION.md)、[架构文档](docs/ARCHITECTURE.md) 与 [视觉系统](DESIGN.md)。

## 首次准备（需要联网）

```bash
npm install
npx remotion browser ensure
```

Remotion 的 Headless Chrome 缓存在项目 `node_modules/.remotion/` 下。npm 依赖和浏览器准备完成后，编辑、预览与渲染不依赖第三方网络服务。

原创测试音轨已包含在 `public/music/representative.mp3`。如需重新生成：

```bash
npx tsx scripts/generate-test-audio.ts
```

## 启动工作台

```bash
npm run dev:all
```

- 网页：`http://127.0.0.1:5173`
- 渲染服务：`http://127.0.0.1:3838`
- 服务只监听回环地址；不要把端口暴露到局域网。
- `dev:all` 可重复执行：已有健康服务会直接复用，只启动缺失服务；其他程序占用端口时会明确报错，不会自动换到 `5174`。
- 如需完全重启，先在原终端按 `Ctrl+C` 停止服务，再执行 `npm run dev:all`。

生产模式：

```bash
npm run build
npm start
```

打开 `http://127.0.0.1:3838`。服务端会托管 `dist-web`。

## 输入格式

```text
用户：请解释状态机
助手：状态机包含状态、事件和迁移规则。
```ts
type State = "idle" | "ready";
```
```

- 支持多行、基础 Markdown、行内代码和三反引号代码围栏。
- 代码中的 `用户：` / `助手：` 不会拆成新消息。
- 空消息、角色标记前的非空文本会给出带行号的错误。
- 不支持 OCR、PDF、网页抓取或平台私有导出格式。
- 文本文件上限 1 MB；音乐上限 20 MB；服务端按扩展名接受常见本地音频。

## 播放与导出

- 默认 9:16、1080×1920、30 fps、H.264、yuv420p、BT.709；横屏可选 1920×1080。
- 竖屏前 2 秒使用原始用户问题做大字开场，正文约 48px、代码约 40px；开场使用本地 Noto Serif SC，时长与软限制均计入这 2 秒。
- 起止范围按消息编号，闭区间。
- 全局速度和单条速度覆盖会同时改变展示、停留和滚动时间。
- 用户输入速度与助手输出速度可分别调整；用户消息先在 composer 输入，发送后进入气泡。
- 完整历史保留在 DOM 中并自然底部对齐，不通过 `.slice()` 删除旧消息。
- 普通文本逐字符输出并保留行内格式；代码按源码前缀生成，超宽换行；长内容按块滚动。
- 两分钟是软限制：缩小范围或明确勾选放宽；不会静默截断。
- 本地音乐只发送到 `127.0.0.1` 渲染服务；任务结束清理临时音频。
- 单任务渲染，支持 SSE 进度、取消、取消后重试和 MP4 下载。

## CLI 渲染

```bash
# 代表性片段，含中文、Emoji、长代码、滚动和音乐
npm run render

# 手机端竖屏：2 秒大字开场 + 原生聊天
npm run render:mobile

# 近两分钟压力片段
npx remotion render src/remotion/index.ts StressVideo out/stress.mp4 \
  --pixel-format=yuv420p --color-space=bt709

# 竖屏压力片段
npx remotion render src/remotion/index.ts MobileStressVideo out/mobile-stress.mp4 \
  --pixel-format=yuv420p --color-space=bt709
```

Remotion Studio：

```bash
npm run studio
```

## 测试与验收

```bash
npm test
npm run typecheck
npm run build

# 验证编码、分辨率、帧率、像素格式、音画时长及完整解码
npm run verify:video -- out/conversation.mp4

# 压力渲染 + 每 2 秒工作集采样 + 完整验收
npx tsx scripts/render-with-metrics.ts
npm run verify:video -- out/stress-metrics.mp4

# 真实 HTTP：长任务取消、立即重试、短任务下载
npx tsx scripts/test-export.ts

# 只测短任务（需要本地渲染服务已启动）
# PowerShell: $env:SKIP_CANCEL = '1'
# 同时携带本地音乐：$env:WITH_MUSIC = '1'
npx tsx scripts/test-export.ts
```

验收报告写入 `out/verification/report.json`。截图和真实渲染结果不能由单元测试替代。

## 当前边界

- 不保存历史项目，不提供数据库或账号。
- 不做 AI 摘要、配音、数字人、专业时间线、多模板或云渲染。
- 普通文本和代码采用确定性逐字符输出；复杂 Markdown 扩展不作为首版保证。
- 代码高亮按本地渲染结果为准；复杂跨行语法语义不作为首版保证。
- 本地性能、断网复验及长消息视觉结果以 `docs/VALIDATION.md` 的实测记录为准。

## 排查

- 若看到早期 TDD 日志“对话解析尚未实现”，请用当前代码重新运行 `npm test -- tests/conversation.test.ts`，不要依据旧输出判断现状。
- `EADDRINUSE` 表示服务已经启动，可直接使用上述地址；`dev:all` 会自动识别并复用。
- 单独执行 `npm run dev` 或 `npm run server` 时，如果对应端口已占用，会明确退出；Vite 使用 `strictPort`，不会自动回退到 `5174`。

## 许可

项目未复制调研仓库源码。Remotion 使用其自有许可，个人或符合条件的团队可免费使用，较大组织与商业自动化需核对当前条款：

- <https://www.remotion.dev/docs/license>
- <https://www.remotion.dev/docs/miscellaneous/ffmpeg-license>

字体与 Highlight.js 许可文本位于 `public/licenses/`。音乐仅使用程序生成的测试音轨；用户需自行确保所选择音乐的使用权。
