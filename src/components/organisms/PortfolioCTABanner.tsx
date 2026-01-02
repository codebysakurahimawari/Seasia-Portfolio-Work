"use client";

import React from "react";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";

const PortfolioCTABanner: React.FC = () => {
  const CUT = 12;
  const BORDER = .8;

  return (
    <section className="relative mx-auto max-w-7xl mt-16 px-2">
      {/* OUTER GRADIENT BORDER (same as Navbar) */}
      <div
        className="relative w-full"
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
        {/* ANGLED DARK OVERLAY (same as Navbar) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "#1c1c25",
            clipPath: `polygon(15% 0%, 95% 0%, 85% 100%, 2% 100%)`,
          }}
        />

        {/* INNER CTA CONTAINER */}
        <div
          className="
            relative bg-[#111115] border-8 border-[#09090e]
            px-6 py-10 md:px-10
            flex flex-col md:flex-row
            items-center justify-between
            gap-6 text-center md:text-left
          "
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
          {/* TEXT */}
          <div className="max-w-3xl">
            <Heading as="h3" className="text-white mb-2">
              Interested in a similar project?
            </Heading>
            <Text className="text-gray-300">
              Let&apos;s collaborate to bring your vision to life with innovative
              design and cutting-edge technology.
            </Text>
          </div>

          {/* CTA */}
          <Button variant="primary" size="md">
            Get in Touch
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioCTABanner;
