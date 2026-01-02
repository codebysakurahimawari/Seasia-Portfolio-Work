"use client";

import React from "react";
import { Text } from "@/components/atoms/Text";

interface Feature {
  icon: React.ReactNode;
  title: string;
}

interface KeyFeaturesSectionProps {
  features: Feature[];
}

export const KeyFeaturesSection: React.FC<KeyFeaturesSectionProps> = ({
  features,
}) => {
  const CUT = 12;
  const BORDER_COLOR = "#724ce8"; // border color for cut frame
  const BORDER_WIDTH = 2;

  const iconClip = `polygon(
    ${CUT}px 0%,
    100% 0%,
    100% calc(100% - ${CUT}px),
    calc(100% - ${CUT}px) 100%,
    0% 100%,
    0% ${CUT}px
  )`;

  return (
    <section className="py-16 text-white">
      {/* Section Heading */}
      <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12">
        Key Features
      </h2>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex items-center  gap-2 p-4 bg-[#111115] rounded-lg"
          >
            {/* Icon with cut border */}
            <div
              className="relative flex items-center justify-center p-2"
              style={{
                border: `${BORDER_WIDTH}px solid ${BORDER_COLOR}`,
                clipPath: iconClip,
                WebkitClipPath: iconClip,
              }}
            >
              <div className="text-indigo-500 text-3xl">{feature.icon}</div>
            </div>

            {/* Title */}
            <Text size="md" className="text-center text-gray-200">
              {feature.title}
            </Text>
          </div>
        ))}
      </div>
    </section>
  );
};
