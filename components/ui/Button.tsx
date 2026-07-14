"use client";

import Link from "next/link";

export type ButtonVariant = "primary" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  className?: string;
  children: React.ReactNode;
  disabled?: boolean;
  asLink?: string;
  download?: boolean;
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-body-sm",
  md: "h-10 px-6 text-body-md",
  lg: "h-12 px-8 text-body-lg",
};

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-accent-primary text-bg-primary hover:bg-[#85CC00] hover:shadow-[0_4px_12px_rgba(118,185,0,0.3)] active:bg-[#6AA000] active:shadow-none",
  ghost: "bg-transparent border border-border-default text-text-primary hover:bg-bg-tertiary hover:border-border-strong active:bg-bg-surface",
  link: "bg-transparent text-text-primary hover:text-accent-primary underline-offset-4 hover:underline",
};

export function Button({ variant = "primary", size = "md", asLink, loading, children, className = "", disabled, download: isDownload, ...props }: ButtonProps) {
  const baseStyles = [
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200",
    "focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-primary",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    "min-w-[80px] max-w-[320px]",
    sizeStyles[size],
    variantStyles[variant],
  ].join(" ");

  const content = loading ? (
    <>
      <svg className="animate-spin -ml-1 mr-2 h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
      Loading...
    </>
  ) : (
    children
  );

  if (asLink) {
    if (isDownload) {
      return (
        <a href={asLink} className={`${baseStyles} ${className}`} download {...props}>
          {content}
        </a>
      );
    }
    return (
      <Link href={asLink} className={`${baseStyles} ${className}`} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button disabled={disabled || loading} className={`${baseStyles} ${className}`} {...props}>
      {content}
    </button>
  );
}