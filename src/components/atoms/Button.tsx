"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary";
type ButtonSize = "sm" | "md" | "lg" | "xl";
type ButtonWidth = "auto" | "full";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  width?: ButtonWidth;
}

export const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>(
  (
    {
      variant = "primary",
      size = "md",
      width = "auto",
      className = "",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const CUT = 10;   // corner cut
    const BORDER = 1; // border thickness

    const sizes = {
      sm: "h-8 px-4 text-xs",
      md: "h-10 px-8 text-sm",
      lg: "h-12 px-10 text-base",
      xl: "h-14 px-12 text-lg",
    };

    const widthClass = width === "full" ? "w-full" : "inline-block";

    // Inner button background always same
    const innerStyle = "bg-[#09090e] text-white";

    // Only border differs
    const borderVariants = {
      primary:
        "bg-[linear-gradient(90deg,#724ce8,#c34c52,#fec8c8,#4161bf,#724ce8)]",
      secondary: "bg-[#353539]",
      tertiary: "bg-[#5c5c5c]",
    };

    return (
      /* BORDER WRAPPER */
      <div
        className={`${widthClass} transition-transform duration-200 hover:scale-105
        ${borderVariants[variant]} ${className}`}
        style={{
          padding: BORDER,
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
        {/* INNER BUTTON */}
        <button
          ref={ref}
          disabled={disabled}
          className={`flex items-center justify-center w-full cursor-pointer font-medium
            transition-transform transition-colors
            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500
            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
            ${sizes[size]} ${innerStyle}`}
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
          {...props}
        >
          {children}
        </button>
      </div>
    );
  }
);

Button.displayName = "Button";
