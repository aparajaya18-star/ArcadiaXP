// components/HighscoreDisplay.tsx
"use client";

import { StaticImageData } from "next/image";
import PixelIcon from "./PixelIcon";

interface HighscoreDisplayProps {
  score: number | null;
  icon?: string; // trophy icon
  iconSize?: number;
  label?: string; // default "Highscore"
}

export default function HighscoreDisplay({
  score,
  icon,
  iconSize = 24,
  label = "Highscore",
}: HighscoreDisplayProps) {
  return (
    <p className="highscore">
      {icon && <PixelIcon src={icon} size={iconSize} className="trophy-icon" />}
      {label} : {score ?? "—"}
    </p>
  );
}