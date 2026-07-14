"use client";

import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | "full";
  padding?: "none" | "sm" | "md" | "lg";
}

const maxWidthStyles = {
  xs: "max-w-[480px]",
  sm: "max-w-[640px]",
  md: "max-w-[768px]",
  lg: "max-w-[1024px]",
  xl: "max-w-[1200px]",
  full: "max-w-full",
};

const paddingStyles = {
  none: "",
  sm: "px-4",
  md: "px-6",
  lg: "px-8 lg:px-10",
};

export function Container({ children, className = "", maxWidth = "xl", padding = "md" }: ContainerProps) {
  return (
    <div className={`${maxWidthStyles[maxWidth]} mx-auto ${paddingStyles[padding]} ${className}`}>
      {children}
    </div>
  );
}