"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/atoms/Button";
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Dribbble,
} from "lucide-react";

export const Footer = () => {
  const CUT = 12;
  const BORDER = 1;

  return (
    <footer className="relative mt-20 px-2">
      {/* OUTER GRADIENT BORDER */}
      <div
        className="relative w-full  mx-auto"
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
        {/* ANGLED OVERLAY */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "#1c1c25",
            clipPath: `polygon(14% 0%, 96% 0%, 88% 100%, 4% 100%)`,
          }}
        />

        {/* INNER FOOTER */}
        <div
          className="
            relative bg-[#1c1c25] border-4 border-[#09090e]
            px-4 py-6 lg:px-8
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
          {/* MAIN ROW */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* LEFT: Logo + text */}
            <div className="flex items-center gap-4">
              <Link href="/" className="shrink-0">
                <Image
                  src="/site-logo.svg"
                  alt="Logo"
                  width={110}
                  height={64}
                />
              </Link>
              <p className="text-xs text-gray-400 max-w-xs hidden sm:block">
                Innovative digital experiences focused on performance and design.
              </p>
            </div>

            {/* CENTER: Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: "https://github.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Instagram, href: "https://instagram.com" },
                { icon: Dribbble, href: "https://dribbble.com" },
              ].map(({ icon: Icon, href }, index) => (
                <Link
                  key={index}
                  href={href}
                  target="_blank"
                  className="
                    flex items-center justify-center
                    w-9 h-9 rounded-md
                    bg-[#111115] text-gray-400
                    hover:text-white hover:bg-[#7247e8]/20
                    transition
                  "
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>

            {/* RIGHT: CTA */}
            <div className="hidden lg:block">
              <Button variant="primary" size="sm">
                Get in Touch
              </Button>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="mt-4 pt-3 border-t border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <span>© {new Date().getFullYear()} Your Company</span>
            <div className="flex gap-4">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
