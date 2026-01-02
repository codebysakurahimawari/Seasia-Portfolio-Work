"use client";

import React from "react";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";
import { StackedCutImages } from "../atoms/StackedCutImages";

const PortfolioHero: React.FC = () => {
    const CUT = 18;
    const BORDER = 1;

    const clip = `polygon(
    ${CUT}px 0%,
    100% 0%,
    100% calc(100% - ${CUT}px),
    calc(100% - ${CUT}px) 100%,
    0% 100%,
    0% ${CUT}px
  )`;

    return (
        <section className="relative mt-16 px-3">
            {/* AMBIENT GLOW */}
            <div className="absolute inset-0 -z-10 flex justify-center">
                <div className="h-[420px] w-[70%] bg-gradient-to-r from-[#724ce8] via-[#c34c52] to-[#4161bf] blur-[140px] opacity-25" />
            </div>

            <div className="relative container mx-auto">
                <div
                    className="relative bg-[#0f0f17] border border-[#1e1e2a] px-8 py-14 md:px-14"
                    style={{ clipPath: clip, WebkitClipPath: clip }}
                >
                    {/* GRID */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
                        {/* LEFT CONTENT */}
                        <div>
                            {/* META */}
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-xs uppercase tracking-widest text-[#7247e8]">
                                    Client
                                </span>
                                <span className="text-sm text-gray-400">ShopVista</span>
                                <span className="h-px w-8 bg-gray-600" />
                                <span className="text-xs text-gray-400">
                                    E-Commerce • Web App • AI
                                </span>
                            </div>

                            {/* TITLE */}
                            <Heading as="h1" className="text-white leading-tight mb-6">
                                Redesigning Commerce for
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#8b6cff] to-[#ff9b9b]">
                                    Speed, Scale & Conversion
                                </span>
                            </Heading>

                            {/* DESCRIPTION */}
                            <Text className="text-gray-300 max-w-xl mb-10 text-lg leading-relaxed">
                                We partnered with ShopVista to re-architect their e-commerce
                                platform from the ground up — combining UX strategy, scalable
                                architecture, and AI-driven insights.
                            </Text>

                            {/* STATS */}
                            <div className="flex flex-wrap gap-8 mb-10">
                                <div>
                                    <p className="text-2xl font-semibold text-white">+42%</p>
                                    <p className="text-sm text-gray-400">Conversion Rate</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-semibold text-white">3×</p>
                                    <p className="text-sm text-gray-400">Performance</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-semibold text-white">6 weeks</p>
                                    <p className="text-sm text-gray-400">Time to Launch</p>
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="flex flex-wrap gap-4">
                                <Button variant="primary">View Live Project</Button>
                                <Button variant="secondary">Start a Similar Project</Button>
                            </div>
                        </div>

                        {/* RIGHT STACKED IMAGES */}
                        <div className="relative h-[420px] hidden lg:block">
                            {/* BACK IMAGE */}
                            <StackedCutImages
                                frontSrc="/images/portfolio-images/portfolio-img (7).jpg"
                                backSrc="/images/portfolio-images/portfolio-img (2).jpg"
                                size="lg"
                            />

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PortfolioHero;
