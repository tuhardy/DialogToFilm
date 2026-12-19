import type { ContentBlock, Message } from "./types";

export const blockizeMessages = (messages: Message[]): ContentBlock[] => {
  const result: ContentBlock[] = [];

  for (const message of messages) {
    let ordinal = 0;
    let paragraphLines: string[] = [];
    let codeLines: string[] = [];
    let language: string | null = null;
    let inCode = false;

    const nextId = () => `${message.id}-b${String(++ordinal).padStart(3, "0")}`;

    const flushParagraph = () => {
      const text = paragraphLines.join("\n").trim();
      paragraphLines = [];
      if (!text) return;
      result.push({
        id: nextId(),
        messageId: message.id,
        kind: "paragraph",
        text,
        ordinal,
      });
    };

    const flushCode = () => {
      const text = codeLines.join("\n");
      result.push({
        id: nextId(),
        messageId: message.id,
        kind: "code",
        text,
        language,
        lineCount: text ? text.split("\n").length : 0,
        ordinal,
      });
      codeLines = [];
      language = null;
    };

    for (const line of message.sourceText.split("\n")) {
      if (!inCode) {
        const opening = /^\s*```([^`]*)\s*$/.exec(line);
        if (opening) {
          flushParagraph();
          inCode = true;
          language = opening[1]?.trim() || null;
          continue;
        }
        if (!line.trim()) {
          flushParagraph();
        } else {
          paragraphLines.push(line);
        }
        continue;
      }

      if (/^\s*```\s*$/.test(line)) {
        flushCode();
        inCode = false;
      } else {
        codeLines.push(line);
      }
    }

    if (inCode) flushCode();
    else flushParagraph();
  }

  return result;
};
