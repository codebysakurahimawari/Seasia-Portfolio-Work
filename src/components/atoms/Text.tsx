import { ReactNode } from "react";

type TextProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "muted" | "danger" | "success";
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
};

const variantClasses = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
  danger: "text-error",
  success: "text-success",
};

const sizeClasses = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

export function Text({
  children,
  variant = "primary",
  size = "md",
  className = "",
}: TextProps) {
  return (
    <p
      className={`${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </p>
  );
}
export default Text