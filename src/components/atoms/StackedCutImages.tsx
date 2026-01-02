"use client";

import React from "react";

type Size = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

interface StackedCutImagesProps {
  frontSrc: string;
  backSrc?: string; // optional now
  size?: Size;
  altFront?: string;
  altBack?: string;
  showGradientBorder?: boolean; // optional
  className?: string;
}

const SIZE_MAP: Record<
  Size,
  { height: number; width: number; offset: number }
> = {
  sm: { height: 260, width: 80, offset: 20 },
  md: { height: 320, width: 82, offset: 24 },
  lg: { height: 420, width: 85, offset: 32 },
  xl: { height: 520, width: 88, offset: 36 },
  "2xl": { height: 620, width: 90, offset: 40 },
  full: { height: 720, width: 100, offset: 48 },
};

const CUT = 18;
const BORDER = 0.5;

const clip = (cut: number) => `polygon(
  ${cut}px 0%,
  100% 0%,
  100% calc(100% - ${cut}px),
  calc(100% - ${cut}px) 100%,
  0% 100%,
  0% ${cut}px
)`;

/* -------------------------------------------------- */
/* INTERNAL IMAGE CARD */
/* -------------------------------------------------- */
const ImageCard: React.FC<{
  src: string;
  alt: string;
  style: React.CSSProperties;
  showGradientBorder: boolean;
}> = ({ src, alt, style, showGradientBorder }) => {
  if (!showGradientBorder) {
    return (
      <div
        className="absolute bg-[#111] shadow-xl"
        style={{
          ...style,
          clipPath: clip(CUT),
          WebkitClipPath: clip(CUT),
        }}
      >
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className="absolute"
      style={{
        ...style,
        padding: BORDER,
        background:
          "linear-gradient(90deg,#724ce8,#c34c52,#fec8c8,#4161bf,#724ce8)",
        clipPath: clip(CUT),
        WebkitClipPath: clip(CUT),
      }}
    >
      <div
        className="w-full h-full bg-[#111] shadow-xl"
        style={{
          clipPath: clip(CUT - BORDER),
          WebkitClipPath: clip(CUT - BORDER),
        }}
      >
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

/* -------------------------------------------------- */
/* MAIN ATOM */
/* -------------------------------------------------- */
export const StackedCutImages: React.FC<StackedCutImagesProps> = ({
  frontSrc,
  backSrc,
  size = "lg",
  altFront = "Front image",
  altBack = "Back image",
  showGradientBorder = true,
  className = "",
}) => {
  const { height, width, offset } = SIZE_MAP[size];
  const isStacked = Boolean(backSrc);

  return (
    <div
      className={`relative hidden lg:block ${className}`}
      style={{ height }}
    >
      {/* BACK IMAGE (only if provided) */}
      {isStacked && backSrc && (
        <ImageCard
          src={backSrc}
          alt={altBack}
          showGradientBorder={showGradientBorder}
          style={{
            top: offset,
            left: offset,
            width: `${width}%`,
            height: `${width}%`,
            zIndex: 0,
          }}
        />
      )}

      {/* FRONT / SINGLE IMAGE */}
      <ImageCard
        src={frontSrc}
        alt={altFront}
        showGradientBorder={showGradientBorder}
        style={{
          top: 0,
          left: 0,
          width: `${width}%`,
          height: `${width}%`,
          zIndex: 10,
        }}
      />
    </div>
  );
};
