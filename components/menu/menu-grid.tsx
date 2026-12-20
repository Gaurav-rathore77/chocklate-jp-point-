"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { menuCategories, menuItems, type MenuCategory } from "@/lib/menu";

export function MenuGrid() {
  const [active, setActive] = useState<MenuCategory>("All");
  const reduceMotion = useReducedMotion();

  const visible =
    active === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === active);
  const [featured, ...rest] = visible;

  const entrance = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } };

  return (
    <div className="mt-14">
      <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div
          role="group"
          aria-label="Filter menu by category"
          className="flex w-max flex-wrap gap-2"
        >
          {menuCategories.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={isActive}
                className={`relative shrink-0 border px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                  isActive
                    ? "border-accent text-ink"
                    : "border-line text-muted hover:border-accent hover:text-cream"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-filter-active"
                    aria-hidden="true"
                    className="absolute inset-0 bg-accent"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 34 }
                    }
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.28em] text-muted">
        <span className="h-px w-8 bg-accent" />
        <span role="status">
          Showing{" "}
          <span className="font-semibold text-accent">{visible.length}</span>{" "}
          {visible.length === 1 ? "dish" : "dishes"}
          {active !== "All" ? ` in ${active}` : " across the menu"}
        </span>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <AnimatePresence mode="wait">
          <motion.article
            key={featured.name}
            {...entrance}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.4 }}
            className="group relative h-[430px] overflow-hidden border border-line bg-card sm:h-[540px]"
          >
            <Image
              src={featured.image}
              alt={featured.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent"
            />
            <div
              aria-hidden="true"
              className="bg-texture pointer-events-none absolute inset-0 opacity-70"
            />

            <span className="absolute left-5 top-5 border-l-2 border-accent bg-ink/70 px-3 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-cream backdrop-blur-sm">
              Featured / {featured.category}
            </span>
            <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-cream/30 text-cream/80 transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-accent">
                Signature selection
              </p>
              <div className="mt-3 flex items-end justify-between gap-5">
                <h3 className="font-heading text-3xl uppercase leading-[0.95] tracking-tight text-cream sm:text-5xl">
                  {featured.name}
                </h3>
                <span className="shrink-0 font-heading text-2xl text-accent sm:text-3xl">
                  {featured.price}
                </span>
              </div>
              <p className="mt-4 max-w-md text-xs leading-relaxed text-muted sm:text-sm">
                {featured.description}
              </p>
            </div>
          </motion.article>
        </AnimatePresence>

        <div className="border-t border-line">
          <AnimatePresence initial={false} mode="popLayout">
            {rest.map((item) => (
              <motion.article
                layout
                key={item.name}
                {...entrance}
                exit={reduceMotion ? undefined : { opacity: 0, x: 12 }}
                transition={{ duration: reduceMotion ? 0 : 0.32 }}
                className="group flex items-center gap-4 border-b border-line py-4 transition-colors duration-300 hover:bg-card/60 sm:gap-5 sm:px-2"
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-line bg-card sm:h-20 sm:w-20">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="truncate font-heading text-lg uppercase tracking-tight text-cream transition-colors duration-300 group-hover:text-accent sm:text-xl">
                      {item.name}
                    </h3>
                    <span className="shrink-0 font-heading text-base text-accent sm:text-lg">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[0.72rem] leading-relaxed text-muted/85 sm:text-xs">
                    {item.description}
                  </p>
                  <p className="mt-2 text-[0.55rem] uppercase tracking-[0.24em] text-muted/60">
                    {item.category}
                  </p>
                </div>

                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
