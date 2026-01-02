"use client"; // 🔥 Must be a client component to use useRouter

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation"; // App Router
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";

interface Three3dImageCardProps {
  imageSrc: string;
  imageAlt?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
}

const Three3dImageCard: React.FC<Three3dImageCardProps> = ({
  imageSrc,
  imageAlt = "Card image",
  title = "TRUSTED BY WEB3 LEADERS",
  description = "community attention into ownership.",
  buttonLabel = "Stake",
  onButtonClick,
}) => {
  const router = useRouter();

  // Default click handler: navigate to /PortfolioPage
  const handleClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      router.push("/PortfolioPage");
    }
  };

  const CUT = 16;
  const BORDER = 2;

  return (
    <div
      className="
        relative inline-block
        transition-[background-position,transform] duration-700 ease-out
        hover:scale-102
      "
      style={{
        padding: BORDER,
        background:
          "linear-gradient(90deg,#724ce8,#c34c52,#fec8c8,#4161bf,#724ce8)",
        backgroundSize: "300% 300%",
        backgroundPosition: "0% 50%",
        clipPath: `polygon(
          ${CUT}px 0%,
          100% 0%,
          100% calc(100% - ${CUT}px),
          calc(100% - ${CUT}px) 100%,
          0% 100%,
          0% ${CUT}px
        )`,
      }}
    >
      {/* Top-left gradient corner */}
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: CUT,
          height: CUT,
          background:
            "linear-gradient(45deg,#724ce8,#c34c52,#fec8c8,#4161bf,#724ce8)",
          clipPath: "polygon(0 0, 100% 0, 0 100%)",
        }}
      />

      {/* Angled decorative overlay */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          background: "#1c1c25",
          clipPath: `polygon(
            85px 0%,
            100% 0%,
            100% 75%,
            0% 100%,
            0% 10%,
            0% 15%
          )`,
        }}
      />

      {/* Inner card */}
      <div
        className="relative flex flex-col overflow-hidden shadow-xl p-[2px]"
        style={{
          clipPath: `polygon(
            ${CUT - BORDER}px 0%,
            103% 0%,
            100% calc(100% - ${CUT - BORDER}px),
            calc(100% - ${CUT - BORDER}px) 100%,
            0% 100%,
            0% ${CUT - BORDER}px
          )`,
          background: "#111115",
        }}
      >
        {/* Image */}
        <div className="relative h-48 w-full">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Content */}
        <div className="flex flex-col p-4">
          <Text size="sm" className="text-white">
            {description}
          </Text>
          <Heading as="h5" className="text-[#7247e8]">
            {title}
          </Heading>

          <div className="mt-5">
            <Button
              variant="secondary"
              size="md"
              width="full"
              onClick={handleClick} // 🔥 Client-safe router navigation
            >
              {buttonLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Three3dImageCard;
