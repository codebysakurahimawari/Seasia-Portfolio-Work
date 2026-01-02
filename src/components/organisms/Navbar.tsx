"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/atoms/Button";
import { IconLinkButton } from "@/components/atoms/IconLinkButton";

import {
  Layers,
  TrendingUp,
  Rocket,
  Coins,
  Users,
  MoreHorizontal,
  ChevronDown,
  Menu,
  X,
  Globe,
  LayoutGrid,
  Palette,
  Smartphone,
} from "lucide-react";

export const Navbar = () => {

  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreMobileOpen, setMoreMobileOpen] = useState(false);

  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  const cgptRef = useRef<HTMLButtonElement | null>(null);
  const moreRef = useRef<HTMLButtonElement | null>(null);
  const navbarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  const CUT = 12;
  const BORDER = 1;



  const getDropdownPos = (ref: React.RefObject<HTMLButtonElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      return { top: rect.bottom + window.scrollY, left: rect.left + window.scrollX };
    }
    return { top: 0, left: 0 };
  };

  return (
    <nav ref={navbarRef} className="sticky top-4 z-50 m-2 ">
      {/* Outer gradient border */}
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
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "#1c1c25",
            clipPath: `polygon(15% 0%, 95% 0%, 85% 100%, 2% 100%)`,
          }}
        />

        {/* Inner navbar */}
        <div
          className="relative flex items-center justify-between px-2  lg:px-6 bg-[#1c1c25] border-8 border-[#09090e] h-18"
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
          {/* LEFT */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/site-logo.svg" alt="Logo" width={132} height={84} />
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1 relative">
              <IconLinkButton
                href="/projects"
                icon={<LayoutGrid size={16} />}
                label="All Projects"
              />

              <IconLinkButton
                href="/web-applications"
                icon={<Globe size={16} />}
                label="Web Applications"
              />

              <IconLinkButton
                href="/mobile-applications"
                icon={<Smartphone size={16} />}
                label="Mobile Apps"
              />

              <IconLinkButton
                href="/branding"
                icon={<Palette size={16} />}
                label="Branding / Presentation"
              />


            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2">
            <Button variant="primary" className="!hidden lg:!block">Get in Touch</Button>
            <Button variant="primary" size="sm" className="hidden lg:hidden">Get in Touch</Button>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden flex flex-col divide-y-1 lg:divide-none divide-gray-700 gap-1 bg-[#1c1c25] p-4 z-40">
          <IconLinkButton
            href="/projects"
            icon={<LayoutGrid size={16} />}
            label="All Projects"
          />

          <IconLinkButton
            href="/web-applications"
            icon={<Globe size={16} />}
            label="Web Applications"
          />

          <IconLinkButton
            href="/mobile-applications"
            icon={<Smartphone size={16} />}
            label="Mobile Apps"
          />

          <IconLinkButton
            href="/branding"
            icon={<Palette size={16} />}
            label="Branding / Presentation"
          />


          {/* CGPT Mobile */}


          {/* More Mobile */}
          <button
            className="flex items-center justify-between px-4 py-2 text-white border-b border-gray-700"
            onClick={() => setMoreMobileOpen(!moreMobileOpen)}
          >
            More <ChevronDown size={16} />
          </button>


          {/* <Button variant="primary" className="mt-2 w-full">Connect Wallet</Button> */}
        </div>
      )}
    </nav>
  );
};
