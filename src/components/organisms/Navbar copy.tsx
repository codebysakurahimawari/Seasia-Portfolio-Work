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
} from "lucide-react";

export const Navbar = () => {
  // Desktop dropdowns
  const [cgptDesktopOpen, setCgptDesktopOpen] = useState(false);
  const [moreDesktopOpen, setMoreDesktopOpen] = useState(false);

  // Mobile menu + dropdown
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<null | "cgpt" | "more">(null);

  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  const cgptRef = useRef<HTMLButtonElement | null>(null);
  const moreRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  // Close mobile dropdowns when hamburger closes
  useEffect(() => {
    if (!mobileOpen) {
      setOpenMobileDropdown(null);
    }
  }, [mobileOpen]);

  const CUT = 12;
  const BORDER = 1;

 

  const getDropdownPos = (ref: React.RefObject<HTMLButtonElement>) => {
    if (!ref.current) return { top: 0, left: 0 };
    const rect = ref.current.getBoundingClientRect();
    return {
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    };
  };

  return (
    <nav className="sticky top-4 z-50 m-2 mt-0">
      {/* Gradient border */}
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
          className="relative flex items-center justify-between px-2 lg:px-6 bg-[#1c1c25] border-8 border-[#09090e] h-18"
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
            <Link href="/">
              <Image src="/site-logo.svg" alt="Logo" width={84} height={84} />
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              <IconLinkButton href="/ecosystem" icon={<Layers size={16} />} label="Our Ecosystem" />
              <IconLinkButton href="/sales" icon={<TrendingUp size={16} />} label="Sales" />
              <IconLinkButton href="/launchdrop" icon={<Rocket size={16} />} label="Launchdrop" />
              <IconLinkButton href="/staking" icon={<Coins size={16} />} label="Staking" />
              <IconLinkButton href="/referrals" icon={<Users size={16} />} label="Referrals" />

              {/* CGPT Desktop */}
              <div
                onMouseEnter={() => setCgptDesktopOpen(true)}
                onMouseLeave={() => setCgptDesktopOpen(false)}
              >
                <button ref={cgptRef} className="flex items-center gap-1 px-2 py-1 text-white">
                  <Coins size={16} /> $CGPT <ChevronDown size={16} />
                </button>

             
              </div>

              {/* More Desktop */}
              <div
                onMouseEnter={() => setMoreDesktopOpen(true)}
                onMouseLeave={() => setMoreDesktopOpen(false)}
              >
                <button ref={moreRef} className="flex items-center gap-1 px-2 py-1 text-white">
                  <MoreHorizontal size={16} /> More <ChevronDown size={16} />
                </button>

              
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2">
            <Button variant="primary" className="!hidden lg:block">
              Connect Wallet
            </Button>

                <Button variant="primary" size="sm" className="hidden !lg:hidden">
              Connect Wallet
            </Button>

            {/* Mobile Hamburger */}
            <button className="lg:hidden text-white" onClick={() => setMobileOpen(p => !p)}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1c1c25]  p-4 space-y-2 rounded-lg">
         <div className="flex space-around divide-x-1 divide-gray-700 lg:divide-none flex-wrap">
             <IconLinkButton href="/ecosystem" icon={<Layers size={16} />} label="Our Ecosystem" />
          <IconLinkButton href="/sales" icon={<TrendingUp size={16} />} label="Sales" />
          <IconLinkButton href="/launchdrop" icon={<Rocket size={16} />} label="Launchdrop" />
          <IconLinkButton href="/staking" icon={<Coins size={16} />} label="Staking" />
          <IconLinkButton href="/referrals" icon={<Users size={16} />} label="Referrals" />
         </div>

          {/* CGPT Mobile */}
          <button
            className="flex justify-between w-full px-4 py-2 text-white border-b border-gray-700"
            onClick={() => setOpenMobileDropdown(o => (o === "cgpt" ? null : "cgpt"))}
          >
            $CGPT <ChevronDown size={16} />
          </button>

         

          {/* More Mobile */}
          <button
            className="flex justify-between w-full px-4 py-2 text-white border-b border-gray-700"
            onClick={() => setOpenMobileDropdown(o => (o === "more" ? null : "more"))}
          >
            More <ChevronDown size={16} />
          </button>

          

          <Button variant="primary" className="w-full mt-2">
            Connect Wallet
          </Button>
        </div>
      )}
    </nav>
  );
};
