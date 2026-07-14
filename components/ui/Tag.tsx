"use client";

import { HTMLAttributes } from "react";

export type TagVariant = "fpga" | "embedded" | "ai" | "robotics" | "research" | "primary";

function isValidTagVariant(v: string | undefined): v is TagVariant {
  return v !== undefined && (["fpga", "embedded", "ai", "robotics", "research", "primary"] as const).includes(v as TagVariant);
}

const variantStyles: Record<TagVariant, string> = {
  fpga: "bg-accent-fpga/20 text-accent-fpga border border-accent-fpga/30",
  embedded: "bg-accent-embedded/20 text-accent-embedded border border-accent-embedded/30",
  ai: "bg-accent-ai/20 text-accent-ai border border-accent-ai/30",
  robotics: "bg-accent-robotics/20 text-accent-robotics border border-accent-robotics/30",
  research: "bg-accent-research/20 text-accent-research border border-accent-research/30",
  primary: "bg-accent-primary/20 text-accent-primary border border-accent-primary/30",
};

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
  uppercase?: boolean;
}

export function Tag({ variant = "primary", uppercase = true, className = "", children, ...props }: TagProps) {
  const safeVariant = isValidTagVariant(variant) ? variant : "primary";
  return (
    <span
      className={[
        "inline-flex items-center px-2 py-1 text-overline font-semibold rounded border",
        "transition-colors duration-200",
        variantStyles[safeVariant],
        uppercase && "uppercase tracking-wider",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}