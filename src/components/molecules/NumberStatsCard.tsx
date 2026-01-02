"use client";

import React from "react";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";

interface NumberStatsCardProps {
  title: string;
  description: string;
  headingAs?: "h2" | "h3" | "h4";
  className?: string;
  dividerClassName?: string;
}

const NumberStatsCard: React.FC<NumberStatsCardProps> = ({
  title,
  description,
  headingAs = "h2",
  className = "",
  dividerClassName = "",
}) => {
  const CUT = 16;
  const BORDER = 1;

  return (
    /* OUTER GRADIENT BORDER */
    <div
      className={`relative inline-block ${className}`}
      style={{
        padding: BORDER,
        background:
          "linear-gradient(90deg,#724ce8,#c34c52,#fec8c8,#4161bf,#724ce8)",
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
      {/* TOP-LEFT GRADIENT CORNER */}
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

      {/* ANGLED DECORATIVE OVERLAY */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "#1c1c25",
          clipPath: `polygon(
            25px 0%,
            100% 0%,
            100% 55px,
            0% 100%,
            0% 10%,
            0% 25px
          )`,
        }}
      />

      {/* INNER CARD */}
      <div
        className="relative flex flex-col lg:flex-row items-center justify-center gap-x-5 bg-[#111115] border border-[#2c2c25] px-4 py-6"
        style={{
          clipPath: `polygon(
            ${CUT - BORDER}px 0%,
            103% 0%,
            100% calc(100% - ${CUT - BORDER}px),
            calc(100% - ${CUT - BORDER}px) 100%,
            0% 100%,
            0% ${CUT - BORDER}px
          )`,
        }}
      >
        {/* Title */}
        <Heading
          as={headingAs}
          className="text-gray-200 whitespace-nowrap"
        >
          {title}
        </Heading>

        {/* Divider */}
        <div
          className={`self-stretch w-px bg-white ${dividerClassName}`}
          aria-hidden="true"
        />

        {/* Description */}
        <Text className="text-white max-w-xl">{description}</Text>
      </div>
    </div>
  );
};

export default NumberStatsCard;
