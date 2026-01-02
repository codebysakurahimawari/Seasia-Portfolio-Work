"use client";

import React from "react";

type Size = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

interface StackedCutImagesProps {
  frontSrc: string;
  backSrc?: string;
  size?: Size;
  altFront?: string;
  altBack?: string;
  showGradientBorder?: boolean;
  className?: string;
}

const SIZE_MAP: Record<Size, { width: number; offset: number }> = {
  sm: { width: 75, offset: 16 },
  md: { width: 80, offset: 20 },
  lg: { width: 85, offset: 28 },
  xl: { width: 88, offset: 32 },
  "2xl": { width: 92, offset: 36 },
  full: { width: 100, offset: 40 },
};

const CUT = 18;
const BORDER = 1;

const clip = (cut: number) => `polygon(
  ${cut}px 0%,
  100% 0%,
  100% calc(100% - ${cut}px),
  calc(100% - ${cut}px) 100%,
  0% 100%,
  0% ${cut}px
)`;

/* ---------------------------------- */
/* INTERNAL IMAGE CARD */
/* ---------------------------------- */
const ImageCard: React.FC<{
  src: string;
  alt: string;
  style: React.CSSProperties;
  showGradientBorder: boolean;
}> = ({ src, alt, style, showGradientBorder }) => {
  if (!showGradientBorder) {
    return (
      <div
        className="absolute inset-y-0 bg-[#111] shadow-xl"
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
      className="absolute inset-y-0"
      style={{
        ...style,
        padding: BORDER,
        background:
          "linear-gradient(90deg,#111115,#c34c52,#fec8c8,#4161bf,#724ce8)",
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

/* ---------------------------------- */
/* MAIN ATOM */
/* ---------------------------------- */
export const StackedCutImagesMain: React.FC<StackedCutImagesProps> = ({
  frontSrc,
  backSrc,
  size = "lg",
  altFront = "Front image",
  altBack = "Back image",
  showGradientBorder = true,
  className = "",
}) => {
  const { width, offset } = SIZE_MAP[size];
  const isStacked = Boolean(backSrc);

  return (
    <div className={`relative hidden lg:block h-full ${className}`}>
      {/* BACK IMAGE */}
      {isStacked && backSrc && (
        <ImageCard
          src={backSrc}
          alt={altBack}
          showGradientBorder={showGradientBorder}
          style={{
            top: offset,
            left: offset,
            width: `${width}%`,
            height: `calc(100% - ${offset}px)`,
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
          height: "100%",
          zIndex: 10,
        }}
      />
    </div>
  );
};
