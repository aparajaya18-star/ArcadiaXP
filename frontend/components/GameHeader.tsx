// components/GameHeader.tsx
"use client";

import { StaticImageData } from "next/image";
import PixelIcon from "./PixelIcon";

interface GameHeaderProps {
  title: string;
  icon?: string; // optional icon PNG/SVG
  iconSize?: number;
}

export default function GameHeader({
  title,
  icon,
  iconSize = 32,
}: GameHeaderProps) {
  return (
    <div className="game-header">
      {icon && <PixelIcon src={icon} size={iconSize} className="header-icon" />}
      <h1 className="game-title">{title}</h1>
    </div>
  );
}