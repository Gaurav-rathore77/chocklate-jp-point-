import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost" | "light";
type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "group inline-flex items-center justify-center gap-3 rounded-[2px] font-semibold uppercase tracking-[0.16em] leading-none transition-all duration-300 ease-out focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-ink hover:bg-accent-soft hover:shadow-[0_14px_40px_-18px_rgba(216,91,53,0.85)]",
  outline:
    "border border-line text-cream hover:border-accent hover:bg-accent/5 hover:text-accent",
  ghost: "text-cream hover:text-accent",
  light: "bg-cream text-ink hover:bg-accent",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-11 px-5 text-[0.65rem]",
  md: "h-[52px] px-7 text-[0.68rem]",
  lg: "h-[60px] px-9 text-[0.72rem]",
};

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  onLinkClick?: () => void;
  "aria-label"?: string;
};

/** A button primitive that renders either a button or a Next.js Link. */
export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  onClick,
  onLinkClick,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onLinkClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
