"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { photo } from "@/lib/images";
import { cn } from "@/lib/utils";

type GalleryImage = {
  src: string;
  alt: string;
  label: string;
  tileClass: string;
};

const images: GalleryImage[] = [
  {
    src: photo("photo-1617196034796-73dfa7b1fd56", 1400),
    alt: "Dark, dramatic close-up of assorted sushi pieces",
    label: "Sushi / Detail",
    tileClass: "col-span-2 aspect-[4/3] lg:col-span-5 lg:row-span-5 lg:aspect-auto",
  },
  {
    src: photo("photo-1482049016688-2d3e1b311543", 1100),
    alt: "Steaming ramen bowl topped with a soft-boiled egg",
    label: "Ramen / No. 01",
    tileClass: "aspect-square lg:col-span-4 lg:row-span-3 lg:aspect-auto",
  },
  {
    src: photo("photo-1525755662778-989d0524087e", 1100),
    alt: "Crispy Asian starter glazed in chilli sauce",
    label: "Small Plates",
    tileClass: "aspect-square lg:col-span-3 lg:row-span-3 lg:aspect-auto",
  },
  {
    src: photo("photo-1556911220-bff31c812dba", 1100),
    alt: "Chef preparing dishes in a warmly lit open kitchen",
    label: "The Craft",
    tileClass: "aspect-square lg:col-span-3 lg:row-span-4 lg:aspect-auto",
  },
  {
    src: photo("photo-1514933651103-005eec06c04b", 1400),
    alt: "Moody contemporary bar and restaurant interior",
    label: "The Room",
    tileClass: "aspect-square lg:col-span-4 lg:row-span-4 lg:aspect-auto",
  },
  {
    src: photo("photo-1559339352-11d035aa65de", 1100),
    alt: "Ambient evening lighting on an outdoor dining terrace",
    label: "After Dark",
    tileClass: "col-span-2 aspect-[4/3] lg:col-span-5 lg:row-span-3 lg:aspect-auto",
  },
  {
    src: photo("photo-1414235077428-338989a2e8c0", 1100),
    alt: "Elegantly set dining table with fine glassware",
    label: "The Table",
    tileClass: "aspect-square lg:col-span-4 lg:row-span-4 lg:aspect-auto",
  },
  {
    src: photo("photo-1553621042-f6e147245754", 1100),
    alt: "Close-up of freshly made sushi rolls on a tray",
    label: "Rolls / Detail",
    tileClass: "aspect-square lg:col-span-3 lg:row-span-3 lg:aspect-auto",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const close = useCallback(() => setActive(null), []);
  const next = useCallback(
    () =>
      setActive((current) =>
        current === null ? null : (current + 1) % images.length,
      ),
    [],
  );
  const previous = useCallback(
    () =>
      setActive((current) =>
        current === null ? null : (current - 1 + images.length) % images.length,
      ),
    [],
  );

  useEffect(() => {
    if (active === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active, close, next, previous]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[105px] lg:grid-cols-12">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`View ${image.label} photograph full screen`}
            className={cn(
              "group relative overflow-hidden border border-line bg-charcoal",
              image.tileClass,
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 45vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
            />
            <div
              aria-hidden="true"
              className="bg-texture pointer-events-none absolute inset-0 opacity-60"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 border-2 border-transparent transition-colors duration-500 group-hover:border-accent/70"
            />

            <span className="absolute bottom-4 left-4 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-cream sm:bottom-5 sm:left-5">
              {image.label}
            </span>
            <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-cream/40 bg-ink/60 text-cream opacity-0 transition-all duration-500 group-hover:border-accent group-hover:text-accent group-hover:opacity-100 sm:right-5 sm:top-5">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/96 px-4 py-20 backdrop-blur-md sm:px-8"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-line text-cream transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <p className="absolute left-5 top-7 text-[0.65rem] uppercase tracking-[0.3em] text-muted">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </p>

            <div
              className="relative h-[62vh] w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
                  transition={{ duration: reduceMotion ? 0 : 0.4, ease }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={images[active].src}
                    alt={images[active].alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-5 text-xs uppercase tracking-[0.28em] text-accent">
              {images[active].label}
            </p>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                previous();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-line text-cream transition-colors duration-300 hover:border-accent hover:text-accent sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-line text-cream transition-colors duration-300 hover:border-accent hover:text-accent sm:right-6"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
