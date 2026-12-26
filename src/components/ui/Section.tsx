import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  as?: "section" | "div";
  ariaLabel?: string;
}

export function Section({
  id,
  children,
  className,
  as = "section",
  ariaLabel,
}: SectionProps) {
  const Tag = as;
  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      className={cn("py-16 sm:py-20 lg:py-24", className)}
    >
      {children}
    </Tag>
  );
}
