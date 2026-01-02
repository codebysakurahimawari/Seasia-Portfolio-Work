import { ReactNode, ElementType } from "react";

type HeadingProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  className?: string;
};

const headingStyles = {
  h1: "text-5xl  tracking-tight",
  h2: "text-4xl  tracking-tight",
  h3: "text-2xl ",
  h4: "text-xl ",
  h5: "text-lg ",
  h6: "text-base ",
};

export function Heading({
  children,
  as = "h2",
  className = "",
}: HeadingProps) {
  const Tag: ElementType = as;
 
  return (
    <Tag
      className={`text-text-primary !font-medium ${headingStyles[as]} ${className}`}
    >
      {children}
    </Tag>
  );
}
