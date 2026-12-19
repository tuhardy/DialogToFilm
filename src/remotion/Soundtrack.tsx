import React from "react";
import { Audio, staticFile } from "remotion";
import type { ProjectMusic } from "./types";

export const Soundtrack: React.FC<{ music: ProjectMusic | null }> = ({
  music,
}) => {
  if (!music) return null;
  const src = music.url ?? staticFile(`music/${music.name}`);
  return <Audio src={src} volume={music.volume} loop />;
};
