import { describe, expect, it } from "vitest";
import { parseConversation } from "../src/core";

describe("conversation parsing", () => {
  it("parses a two-turn conversation into stable ordered messages", () => {
    const result = parseConversation("用户：你好\n助手：你好，世界");

    expect(result).toEqual({
      ok: true,
      messages: [
        {
          id: "m001",
          ordinal: 1,
          role: "user",
          sourceText: "你好",
        },
        {
          id: "m002",
          ordinal: 2,
          role: "assistant",
          sourceText: "你好，世界",
        },
      ],
    });
  });

  it("keeps role-like lines inside fenced code in the current message", () => {
    const result = parseConversation(
      "用户：请查看\n```text\n助手：这不是新消息\n```\n助手：下一条",
    );

    expect(result).toEqual({
      ok: true,
      messages: [
        {
          id: "m001",
          ordinal: 1,
          role: "user",
          sourceText: "请查看\n```text\n助手：这不是新消息\n```",
        },
        {
          id: "m002",
          ordinal: 2,
          role: "assistant",
          sourceText: "下一条",
        },
      ],
    });
  });

  it("reports the marker line when a message is empty", () => {
    const result = parseConversation("用户：\n助手：收到");

    expect(result).toEqual({
      ok: false,
      issues: [{ line: 1, message: "消息内容不能为空" }],
    });
  });

  it("does not silently discard text before the first role marker", () => {
    const result = parseConversation("这是前言\n用户：你好");

    expect(result).toEqual({
      ok: false,
      issues: [
        { line: 1, message: "内容必须放在“用户：”或“助手：”标记之后" },
      ],
    });
  });

  it("rejects input without a conversation", () => {
    const result = parseConversation("  \n\n");

    expect(result).toEqual({
      ok: false,
      issues: [{ line: 1, message: "未找到任何对话消息" }],
    });
  });

  it("normalizes Windows newlines and removes only outer blank lines", () => {
    const result = parseConversation(
      "用户：第一行\r\n\r\n第二行\r\n助手：回答\r\n",
    );

    expect(result).toEqual({
      ok: true,
      messages: [
        {
          id: "m001",
          ordinal: 1,
          role: "user",
          sourceText: "第一行\n\n第二行",
        },
        {
          id: "m002",
          ordinal: 2,
          role: "assistant",
          sourceText: "回答",
        },
      ],
    });
  });
});
