import React from "react";
import { Composition } from "remotion";
import { representativeProject } from "../../fixtures/representative";
import { stressProject } from "../../fixtures/stress";
import { ConversationComposition } from "./ConversationComposition";
import type { ConversationProject } from "./types";

const project = representativeProject as ConversationProject;
const stress = stressProject as ConversationProject;
const calculateMetadata = ({ props }: { props: ConversationProject }) => ({
  durationInFrames: props.timeline.durationInFrames,
  fps: 30,
});

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="ConversationVideo"
      component={ConversationComposition}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={project.timeline.durationInFrames}
      defaultProps={project}
      calculateMetadata={calculateMetadata}
    />
    <Composition
      id="StressVideo"
      component={ConversationComposition}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={stress.timeline.durationInFrames}
      defaultProps={stress}
      calculateMetadata={calculateMetadata}
    />
  </>
);
