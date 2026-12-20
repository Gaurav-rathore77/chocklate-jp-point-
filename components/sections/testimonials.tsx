"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";

const reviews = [
  {
    quote:
      "The sushi is genuinely exciting — familiar flavours pushed somewhere new. And the room? A whole mood.",
    name: "Guest name (sample)",
  },
  {
    quote:
      "Ramen that actually lives up to the hype. Rich, layered and worth crossing town for.",
    name: "Guest name (sample)",
  },
  {
    quote:
      "Everything felt considered, from the lighting to the last bite of dessert. A proper night out.",
    name: "Guest name (sample)",
  },
  {
    quote:
      "Bold without trying too hard. There is a confidence here that shows up on every single plate.",
    name: "Guest name (sample)",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const go = (direction: number) =>
    setIndex((current) => (current + direction + reviews.length) % reviews.length);

  return (
    <Section
      id="testimonials"
      index="07"
      aria-label="Sample reviews"
      className="scroll-mt-24"
    >
      <Container className="relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>The word on JP Point</Eyebrow>
            <h2 className="mt-6 font-heading text-[clamp(3rem,6.5vw,6.4rem)] font-medium uppercase leading-[0.87] tracking-[-0.02em] text-cream">
              The word on
              <br />
              <span className="text-outline">JP Point.</span>
            </h2>
          </div>
          <p className="max-w-sm border-l-2 border-accent pl-4 text-[0.65rem] uppercase leading-relaxed tracking-[0.16em] text-muted">
            Demo content — these are sample reviews, not verified customer
            feedback. Replace with real reviews before launch.
          </p>
        </div>

        <div className="relative mt-14 border border-line bg-card px-6 py-12 sm:px-12 sm:py-16 lg:px-20">
          <div className="bg-texture pointer-events-none absolute inset-0 opacity-50" />
          <Quote
            className="absolute right-6 top-8 h-16 w-16 text-cream/[0.06]"
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={reduceMotion ? false : { opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -28 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease }}
              className="relative"
            >
              <div className="flex gap-1" aria-label="Five out of five (sample rating)">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-accent text-accent"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="mt-7 max-w-4xl font-heading text-2xl uppercase leading-[1.25] tracking-tight text-cream sm:text-4xl lg:text-5xl">
                “{reviews[index].quote}”
              </blockquote>

              <figcaption className="mt-9 flex flex-wrap items-center gap-3 text-[0.62rem] uppercase tracking-[0.28em] text-muted">
                <span className="h-px w-10 bg-accent" />
                {reviews[index].name}
                <span className="text-accent">/ Sample review</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="relative mt-12 flex items-center justify-between gap-5 border-t border-line pt-6">
            <div className="flex items-center gap-2">
              {reviews.map((review, dot) => (
                <button
                  key={review.quote}
                  type="button"
                  onClick={() => setIndex(dot)}
                  aria-label={`Show sample review ${dot + 1}`}
                  aria-current={index === dot ? "true" : undefined}
                  className={`h-1.5 transition-all duration-300 ${
                    index === dot ? "w-10 bg-accent" : "w-4 bg-line hover:bg-muted"
                  }`}
                />
              ))}
              <span className="ml-4 text-[0.62rem] uppercase tracking-[0.28em] text-muted">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(reviews.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="flex h-11 w-11 items-center justify-center border border-line text-cream transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className="flex h-11 w-11 items-center justify-center border border-line text-cream transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
