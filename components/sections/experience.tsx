"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { photo } from "@/lib/images";

const FEATURE_IMAGE = photo("photo-1556911220-bff31c812dba", 2000);

export function Experience() {
  const targetRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="experience"
      ref={targetRef}
      aria-label="The signature JP Point experience"
      className="relative isolate flex min-h-[88vh] items-center overflow-hidden border-y border-line bg-ink py-28 sm:py-32"
    >
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y }}
        className="absolute inset-[-10%_0] -z-30"
      >
        <Image
          src={FEATURE_IMAGE}
          alt="Chefs preparing signature Asian dishes in a busy open kitchen"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-gradient-to-t from-ink/80 via-transparent to-ink/40"
      />
      <div
        aria-hidden="true"
        className="bg-texture pointer-events-none absolute inset-0 -z-10 opacity-70"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-4 hidden select-none font-heading text-[18rem] leading-none text-outline opacity-20 sm:block lg:right-10 lg:text-[24rem]"
      >
        02
      </span>

      <Container className="relative">
        <div className="max-w-3xl">
          <Eyebrow>The Signature Experience</Eyebrow>
          <h2 className="mt-7 font-heading text-[clamp(3.4rem,7.6vw,8rem)] font-medium uppercase leading-[0.86] tracking-[-0.02em] text-cream">
            Flavour without
            <br />
            <span className="text-outline">boundaries.</span>
          </h2>

          <div className="mt-8 h-px w-24 bg-accent" />

          <p className="mt-8 max-w-xl text-sm leading-[1.95] text-cream/80 sm:text-base">
            Tradition inspires us. Creativity defines us. Every plate is an
            exploration of bold ingredients and unforgettable combinations.
          </p>

          <div className="mt-10">
            <Button href="#approach" variant="primary" size="lg">
              Explore Our Experience
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>
      </Container>

      <span
        aria-hidden="true"
        style={{ writingMode: "vertical-rl" }}
        className="absolute bottom-10 right-5 hidden text-[0.58rem] uppercase tracking-[0.4em] text-cream/50 lg:block"
      >
        Tradition inspires us — creativity defines us
      </span>
    </section>
  );
}
