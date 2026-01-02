"use client";

import React from "react";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";

interface NumberStatsCardProps {
  title: string;
  description: string;
  className?: string;
  dividerClassName?: string;
}

const NumberStatsCard: React.FC<NumberStatsCardProps> = ({
  title,
  description,
  className = "",
  dividerClassName = "",
}) => {
  const CUT = 12;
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
      {/* ANGLED DECORATIVE OVERLAY (same as navbar) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "#1c1c25",
          clipPath: "polygon(5% 0%, 85% 0%, 95% 100%, 10% 100%)",
        }}
      />

      {/* INNER CARD */}
      <div
        className="relative flex items-center justify-center gap-x-5 bg-[#111115] border-[#09090e] px-4 py-6"
        style={{
          clipPath: `polygon(
            ${CUT - BORDER}px 0%,
            100% 0%,
            100% calc(100% - ${CUT - BORDER}px),
            calc(100% - ${CUT - BORDER}px) 100%,
            0% 100%,
            0% ${CUT - BORDER}px
          )`,
        }}
      >
        {/* Title */}
        <Heading as="h2" className="text-gray-200 whitespace-nowrap">
          {title}
        </Heading>

        {/* Divider */}
        <div
          className={`self-stretch w-px bg-[#2c2c25] ${dividerClassName}`}
          aria-hidden="true"
        />

        {/* Description */}
        <Text className="text-white max-w-xl">
          {description}
        </Text>
      </div>
    </div>
  );
};

export default NumberStatsCard;
