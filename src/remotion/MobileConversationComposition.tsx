import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { MobileChat, MobileIntro } from "./MobileChat";
import { Soundtrack } from "./Soundtrack";
import type { ConversationProject } from "./types";

export const MOBILE_INTRO_FRAMES = 60;

export const MobileConversationComposition: React.FC<ConversationProject> = (
  project,
) => (
  <AbsoluteFill className="mobile-stage">
    <Sequence durationInFrames={MOBILE_INTRO_FRAMES}>
      <MobileIntro project={project} />
    </Sequence>
    <Sequence from={MOBILE_INTRO_FRAMES} durationInFrames={Math.max(1, project.timeline.durationInFrames - (project.playback.introFrames ?? 0))}>
      <MobileChat project={project} />
    </Sequence>
    <Soundtrack music={project.music} />
  </AbsoluteFill>
);
