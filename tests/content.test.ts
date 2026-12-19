import { describe, expect, it } from "vitest";
import { blockizeMessages } from "../src/core";
import type { Message } from "../src/core";

const message = (sourceText: string): Message => ({
  id: "m001",
  ordinal: 1,
  role: "assistant",
  sourceText,
});

describe("content blocks", () => {
  it("splits paragraphs and fenced code while preserving their order", () => {
    const result = blockizeMessages([
      message("说明\n\n```ts\nconst answer = 42;\nconsole.log(answer);\n```"),
    ]);

    expect(result).toEqual([
      {
        id: "m001-b001",
        messageId: "m001",
        kind: "paragraph",
        text: "说明",
        ordinal: 1,
      },
      {
        id: "m001-b002",
        messageId: "m001",
        kind: "code",
        text: "const answer = 42;\nconsole.log(answer);",
        language: "ts",
        lineCount: 2,
        ordinal: 2,
      },
    ]);
  });
});
