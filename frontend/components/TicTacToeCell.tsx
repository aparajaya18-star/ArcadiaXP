import PixelIcon from "@/components/PixelIcon";
import xPNG from "@/assets/icons/x-icon.png";
import oPNG from "@/assets/icons/o-icon.png";

interface Props {
  value: "X" | "O" | null;
  onClick: () => void;
  isWinning: boolean;
}

export default function TicTacToeCell({
  value,
  onClick,
  isWinning,
}: Props) {
  let iconSrc = null;
  if (value === "X") iconSrc = xPNG;
  if (value === "O") iconSrc = oPNG;

  return (
    <div
      className={`neon-cell ${isWinning ? "win-glow" : ""}`}
      onClick={onClick}
    >
      {iconSrc && <PixelIcon src={iconSrc.src} size={64} />}
    </div>
  );
}