import { StaticImageData } from "next/image";

interface PixelIconProps {
  src: string | StaticImageData; // allow both
  size?: number;
  alt?: string;
  className?: string;
}

export default function PixelIcon({ src, size = 20, alt = "Icon", className }: PixelIconProps) {
  return (
    <img
      src={typeof src === "string" ? src : src.src} // use the .src if it's StaticImageData
      alt={alt}
      className={className}
      style={{
        width: size,
        height: size,
        imageRendering: "pixelated",
        verticalAlign: "middle",
      }}
    />
  );
}