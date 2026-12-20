"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { photo } from "@/lib/images";

const HERO_IMAGE = photo("photo-1600566752355-35792bedcfea", 2000);
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.11,
        delayChildren: reduceMotion ? 0 : 0.25,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.8, ease },
    },
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pb-28 pt-28 lg:pb-24 lg:pt-32"
    >
      {/* Architectural grid and atmospheric light */}
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 -z-30 opacity-[0.16]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_75%_30%,rgba(216,91,53,0.08),transparent_55%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 xl:gap-20">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative z-10 min-w-0"
          >
            <motion.div variants={item} className="flex items-center gap-4">
              <span className="h-px w-10 bg-accent sm:w-14" />
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-accent sm:text-[0.7rem]">
                An unexpected Asian experience
              </p>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-8 font-heading text-[clamp(3.6rem,8.2vw,8.6rem)] font-medium uppercase leading-[0.84] tracking-[-0.025em] text-cream"
            >
              <span className="block">Not your</span>
              <span className="block text-outline">Ordinary</span>
              <span className="block">
                Dining<span className="text-accent">.</span>
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-8 max-w-md text-sm leading-[1.85] text-muted sm:text-base"
            >
              Where bold Asian flavours meet modern culinary creativity.
              Discover a dining experience made to surprise.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Button href="#menu" variant="primary" size="lg">
                EXPLORE MENU
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button href="#reserve" variant="outline" size="lg">
                RESERVE YOUR TABLE
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 flex items-center gap-3 text-[0.6rem] uppercase tracking-[0.28em] text-muted/70"
            >
              <span className="inline-block h-1.5 w-1.5 bg-accent" />
              Est. 2026 — Modern Asian Kitchen &amp; Bar
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 1.06, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.5, ease }}
            className="relative min-w-0"
          >
            {/* Offset hairline frame */}
            <span
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 hidden h-full w-full border border-line/80 sm:block"
            />
            <div className="relative h-[54vh] min-h-[340px] w-full min-w-0 overflow-hidden border border-line bg-charcoal sm:h-[64vh] lg:h-[76vh]">
              <Image
                src={HERO_IMAGE}
                alt="Sushi counter with a chef preparing premium Japanese-inspired dishes"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-ink/10"
              />
              <div
                aria-hidden="true"
                className="bg-texture pointer-events-none absolute inset-0 opacity-80"
              />
              <span className="absolute left-5 top-5 border-l-2 border-accent bg-ink/70 px-3 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-cream backdrop-blur-sm">
                01 / Signature
              </span>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 border-t border-cream/15 bg-ink/75 px-5 py-5 backdrop-blur-sm">
                <div>
                  <p className="font-heading text-xl uppercase tracking-[0.1em] text-cream sm:text-2xl">
                    The art of the unexpected
                  </p>
                  <p className="mt-1 text-[0.6rem] uppercase tracking-[0.25em] text-accent">
                    Sushi · Ramen · Fusion
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden h-10 w-10 shrink-0 items-center justify-center border border-accent/60 font-heading text-lg text-accent sm:flex"
                >
                  ↗
                </span>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="absolute right-3 top-1/2 hidden -translate-y-1/2 rotate-90 whitespace-nowrap text-[0.58rem] uppercase tracking-[0.4em] text-muted/60 xl:block"
            >
              Bold flavours — darker moods
            </span>
          </motion.div>
        </div>
      </Container>

      <div className="absolute bottom-7 left-5 flex items-center gap-4 sm:left-8 lg:left-12 xl:left-16">
        <span className="relative block h-9 w-px overflow-hidden bg-line">
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 block h-4 bg-accent"
            animate={reduceMotion ? undefined : { y: [-16, 36] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span className="text-[0.58rem] uppercase tracking-[0.34em] text-muted">
          Scroll to explore
        </span>
        <ArrowDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      </div>
    </section>
  );
}
