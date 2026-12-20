import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

/** Small accent label that introduces a section, with a signature hairline. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.34em] text-accent",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 shrink-0 bg-accent" />
      {children}
    </p>
  );
}
