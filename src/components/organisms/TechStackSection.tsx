"use client";

import React from "react";
import { Text } from "@/components/atoms/Text";
import { Heading } from "../atoms/Heading";

interface Feature {
    icon: React.ReactNode;
    title: string;
}

interface TechStackSection {
    features: Feature[];
}

export const TechStackSection: React.FC<TechStackSection> = ({
    features,
}) => {
    const CUT = 16;
    const BORDER = 1;

    return (
        <section className="py-16 bg-[#111115] max-w-7xl mx-auto  text-white">
            {/* Section Heading */}
            <Heading as="h2" className="text-center mb-12">
                Technologies Used
            </Heading>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto px-4">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="relative inline-block"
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

                        {/* Decorative overlay */}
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

                        {/* Inner card */}
                        <div
                            className="relative flex  items-center justify-center gap-3 bg-[#111115] border border-[#2c2c25] p-2"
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
                            {/* Icon */}
                            <div className="text-indigo-500 text-3xl">{feature.icon}</div>

                            {/* Title */}
                            <Text size="md" className="text-center text-gray-200">
                                {feature.title}
                            </Text>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
