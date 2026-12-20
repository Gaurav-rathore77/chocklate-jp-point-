import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionTone = "ink" | "charcoal" | "card";

const toneStyles: Record<SectionTone, string> = {
  ink: "bg-ink",
  charcoal: "bg-charcoal",
  card: "bg-card",
};

type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: SectionTone;
  index?: string;
  className?: string;
  "aria-label"?: string;
};

/** A single dark editorial band with an optional oversized section number. */
export function Section({
  children,
  id,
  tone = "ink",
  index,
  className,
  "aria-label": ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "relative py-24 sm:py-28 lg:py-36",
        toneStyles[tone],
        className,
      )}
    >
      {index && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-6 hidden select-none font-heading text-[9rem] leading-none text-cream/[0.035] sm:block lg:right-10 lg:top-8 lg:text-[13rem]"
        >
          {index}
        </span>
      )}
      {children}
    </section>
  );
}
