"use client";

import React, { ReactNode } from "react";
import Link from "next/link";

type IconLinkVariant = "primary" | "secondary" | "tertiary" | "none";
type IconLinkSize = "sm" | "md" | "lg" | "xl";

interface IconLinkButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  icon: ReactNode;
  label: string;
  variant?: IconLinkVariant;
  size?: IconLinkSize;
}

export const IconLinkButton = React.forwardRef<
  HTMLAnchorElement,
  IconLinkButtonProps
>(
  (
    {
      href,
      icon,
      label,
      variant = "none", // ✅ DEFAULT SET TO "none"
      size = "md",
      className = "",
      ...props
    },
    ref
  ) => {
    const sizes = {
      sm: "h-8 px-3 text-xs gap-1.5",
      md: "h-10 px-4 text-sm gap-2",
      lg: "h-12 px-5 text-base gap-2.5",
      xl: "h-14 px-6 text-lg gap-3",
    };

    const variants = {
      primary: "bg-purple-600 text-white hover:bg-purple-700",
      secondary: "bg-gray-800 text-white hover:bg-gray-700",
      tertiary:
        "bg-transparent text-gray-300 hover:text-white hover:bg-gray-800",
      none:
        "bg-transparent text-white font-light hover:opacity-80",
    };

    return (
      <Link
        ref={ref}
        href={href}
        className={`
          inline-flex items-center justify-center
          transition-colors
          
          ${sizes[size]}
          ${variants[variant]}
          ${className}
        `}
        {...props}
      >
        <span className="flex-shrink-0">{icon}</span>
        <span>{label}</span>
      </Link>
    );
  }
);

IconLinkButton.displayName = "IconLinkButton";
