import React from "react";
import { FileUp, Trash2 } from "lucide-react";
import type { ParseResult } from "../../../src/core";

type Props = {
  source: string;
  parsed: ParseResult;
  onChange: (source: string) => void;
  onUploadError: (message: string | null) => void;
};

export const ConversationInput: React.FC<Props> = ({
  source,
  parsed,
  onChange,
  onUploadError,
}) => {
  const fileRef = React.useRef<HTMLInputElement>(null);

  const readFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 1024 * 1024) {
      onUploadError("文本文件不能超过 1 MB，请缩小对话范围");
      return;
    }
    try {
      onChange(await file.text());
      onUploadError(null);
    } catch {
      onUploadError("无法读取文件，请确认它是 UTF-8 文本");
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <section className="work-panel input-panel" aria-labelledby="input-title">
      <div className="panel-heading">
        <div>
          <h2 id="input-title">对话原文</h2>
          <p>每轮以“用户：”或“助手：”开头</p>
        </div>
        <span className="measure-label">{source.length.toLocaleString()} 字符</span>
      </div>
      <div className="input-actions">
        <button className="button button--secondary" type="button" onClick={() => fileRef.current?.click()}>
          <FileUp size={16} /> 导入 .txt
        </button>
        <button className="icon-button" type="button" title="清空对话" aria-label="清空对话" onClick={() => onChange("")}>
          <Trash2 size={16} />
        </button>
        <input ref={fileRef} className="visually-hidden" type="file" accept=".txt,text/plain" onChange={(event) => void readFile(event.target.files?.[0])} />
      </div>
      <textarea
        className={`conversation-input${!parsed.ok ? " has-error" : ""}`}
        value={source}
        spellCheck={false}
        aria-label="对话原文"
        aria-describedby="parse-status"
        placeholder={"用户：把这段对话变成视频\n助手：我会保留原文，并生成动态回放。"}
        onChange={(event) => onChange(event.target.value)}
      />
      <div id="parse-status" className={`parse-status ${parsed.ok ? "is-valid" : "is-invalid"}`} role="status">
        {parsed.ok
          ? `${parsed.messages.length} 条消息 · 原文已保留`
          : parsed.issues.map((issue) => <span key={`${issue.line}-${issue.message}`}>第 {issue.line} 行：{issue.message}</span>)}
      </div>
    </section>
  );
};
