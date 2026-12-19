import { mkdir, writeFile } from "node:fs/promises";
import {
  blockizeMessages,
  buildTimeline,
  DEFAULT_PLAYBACK_CONFIG,
  parseConversation,
} from "../src/core";
import { REPRESENTATIVE_SOURCE } from "../fixtures/representative";

const parsed = parseConversation(REPRESENTATIVE_SOURCE);
if (!parsed.ok) throw new Error(JSON.stringify(parsed.issues));
const blocks = blockizeMessages(parsed.messages);
const playback = { ...DEFAULT_PLAYBACK_CONFIG };
const timeline = buildTimeline({ messages: parsed.messages, blocks, config: playback });
const project = {
  messages: parsed.messages,
  blocks,
  playback,
  timeline,
  accentColor: "#72B99A",
  music: null,
};
const frame = timeline.events[0]?.revealEndFrame ?? 0;
await mkdir("out", { recursive: true });
await writeFile("out/default-project.json", JSON.stringify(project), "utf8");
const shortPlayback = { ...playback, startMessageId: "m001", endMessageId: "m001" };
const shortTimeline = buildTimeline({ messages: parsed.messages, blocks, config: shortPlayback });
await writeFile(
  "out/short-project.json",
  JSON.stringify({ ...project, playback: shortPlayback, timeline: shortTimeline }),
  "utf8",
);
console.log(JSON.stringify({ frame, props: "out/default-project.json" }));
