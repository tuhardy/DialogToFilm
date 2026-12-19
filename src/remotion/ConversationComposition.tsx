import React from "react";
import { AbsoluteFill } from "remotion";
import { GenericChat } from "./GenericChat";
import { Soundtrack } from "./Soundtrack";
import type { ConversationProject } from "./types";

export const ConversationComposition: React.FC<ConversationProject> = (
  project,
) => (
  <AbsoluteFill className="conversation-stage">
    <GenericChat project={project} />
    <Soundtrack music={project.music} />
  </AbsoluteFill>
);
