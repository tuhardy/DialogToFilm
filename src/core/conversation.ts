import type { Message, ParseResult, Role } from "./types";

const roleMarker = /^(用户|助手)：(.*)$/;

export const parseConversation = (source: string): ParseResult => {
  const messages: Message[] = [];
  const markerLines: number[] = [];
  let inFence = false;

  for (const [index, line] of source.split(/\r?\n/).entries()) {
    const match = inFence ? null : roleMarker.exec(line);

    if (match) {
      const role: Role = match[1] === "用户" ? "user" : "assistant";
      markerLines.push(index + 1);
      messages.push({
        id: `m${String(messages.length + 1).padStart(3, "0")}`,
        ordinal: messages.length + 1,
        role,
        sourceText: match[2] ?? "",
      });
      continue;
    }

    const current = messages.at(-1);
    if (!current) {
      if (line.trim().length > 0) {
        return {
          ok: false,
          issues: [
            {
              line: index + 1,
              message: "内容必须放在“用户：”或“助手：”标记之后",
            },
          ],
        };
      }
      continue;
    }

    current.sourceText += `\n${line}`;

    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
    }
  }

  if (messages.length === 0) {
    return {
      ok: false,
      issues: [{ line: 1, message: "未找到任何对话消息" }],
    };
  }

  for (const message of messages) {
    const lines = message.sourceText.split("\n");
    while (lines[0]?.trim().length === 0) lines.shift();
    while (lines.at(-1)?.trim().length === 0) lines.pop();
    message.sourceText = lines.join("\n");
  }

  const emptyMessageIndex = messages.findIndex(
    (message) => message.sourceText.trim().length === 0,
  );

  if (emptyMessageIndex >= 0) {
    return {
      ok: false,
      issues: [
        {
          line: markerLines[emptyMessageIndex] ?? 1,
          message: "消息内容不能为空",
        },
      ],
    };
  }

  return { ok: true, messages };
};
