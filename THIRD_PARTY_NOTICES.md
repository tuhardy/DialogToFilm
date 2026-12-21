# 第三方许可说明

## Remotion

项目使用 Remotion 4.0.451。Remotion 不是普通 MIT 开源许可；免费资格、团队人数、自动化渲染与商业用途以其当前官方条款为准：

- https://www.remotion.dev/docs/license
- https://www.remotion.dev/docs/license/faq
- https://www.remotion.dev/docs/miscellaneous/ffmpeg-license

本文件不是法律意见。对外分发或商业部署前必须按实际主体复核。

## 本地字体

- Noto Sans SC：通过 `@fontsource/noto-sans-sc` 本地打包，许可文本 `public/licenses/Noto-Sans-SC-LICENSE.txt`。
- JetBrains Mono：通过 `@fontsource/jetbrains-mono` 本地打包，许可文本 `public/licenses/JetBrains-Mono-LICENSE.txt`。
- Noto Serif SC：通过 `@fontsource/noto-serif-sc` 本地打包，仅用于 C 开场展示字体，许可文本 `public/licenses/Noto-Serif-SC-LICENSE.txt`。

没有运行时 Google Fonts 请求，也没有打包微软雅黑等 Windows 专有字体。Emoji 使用操作系统字体回退，跨系统画面可能不同；当前目标平台为 Windows。

## 内容与语法高亮

- React Markdown：MIT。
- rehype-highlight / lowlight / Highlight.js：MIT；Highlight.js 许可文本 `public/licenses/Highlight-js-LICENSE.txt`。
- React、React DOM：MIT。
- Express：MIT。
- Zod 已从直接依赖移除；Remotion 使用其自身匹配的依赖版本。

这只是关键直接依赖说明，不替代完整传递依赖审计。

## 测试音轨

`public/music/representative.mp3` 由 `scripts/generate-test-audio.ts` 使用 FFmpeg 合成正弦波生成，不采样第三方音乐。用户选择的其他音乐由用户负责授权。

## 编解码器

本机验收使用已安装的 FFmpeg/FFprobe。Remotion 渲染使用其自身 compositor 组件。H.264、AAC 等专利与分发要求可能因地区和用途不同，商业分发前需单独复核。
