import type { ExportOptionsInput, ExportValidation } from "./types";

export const validateExportOptions = (
  input: ExportOptionsInput,
): ExportValidation => {
  const isPortrait = input.format === "portrait";
  const validDimensions = isPortrait
    ? input.width === 1080 && input.height === 1920
    : input.width === 1920 && input.height === 1080;
  if (!validDimensions) {
    return {
      ok: false,
      issues: [
        {
          field: "dimensions",
          message: isPortrait ? "竖屏输出必须为 1080×1920" : "首版仅支持 1920×1080 输出",
        },
      ],
    };
  }

  if (
    !Number.isFinite(input.playback.globalSpeed) ||
    input.playback.globalSpeed <= 0
  ) {
    return {
      ok: false,
      issues: [{ field: "globalSpeed", message: "播放速度必须大于 0" }],
    };
  }

  const userSpeed = input.playback.userTextCharactersPerSecond;
  if (userSpeed != null && (!Number.isFinite(userSpeed) || userSpeed <= 0)) {
    return {
      ok: false,
      issues: [{ field: "userTextCharactersPerSecond", message: "用户输入速度必须大于 0" }],
    };
  }

  const startIndex = input.playback.startMessageId
    ? input.messages.findIndex(
        (message) => message.id === input.playback.startMessageId,
      )
    : 0;
  const endIndex = input.playback.endMessageId
    ? input.messages.findIndex(
        (message) => message.id === input.playback.endMessageId,
      )
    : input.messages.length - 1;

  if (startIndex < 0 || endIndex < startIndex) {
    return {
      ok: false,
      issues: [
        { field: "range", message: "起止消息必须存在且顺序有效" },
      ],
    };
  }

  if (input.music && /^[a-z][a-z\d+.-]*:\/\//i.test(input.music.name)) {
    return {
      ok: false,
      issues: [{ field: "music", message: "仅支持本地音乐文件" }],
    };
  }

  const durationWarning = input.timeline.warnings.find(
    (warning) => warning.code === "soft-duration-exceeded",
  );

  if (durationWarning && !input.allowOverLimit) {
    return {
      ok: false,
      issues: [
        {
          field: "allowOverLimit",
          message: `超过 ${durationWarning.limitSeconds} 秒软时长限制，需明确确认放宽`,
        },
      ],
    };
  }

  return { ok: true };
};
