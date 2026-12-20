import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { photo } from "@/lib/images";

export function Story() {
  return (
    <Section
      id="story"
      tone="charcoal"
      index="01"
      aria-label="Our story"
      className="scroll-mt-24 overflow-hidden"
    >
      <Container className="relative">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="relative lg:col-span-7">
            <div className="relative ml-0 w-full lg:ml-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-card sm:aspect-[5/5] lg:aspect-[4/5]">
                <Image
                  src={photo("photo-1552566626-52f8b828add9", 1400)}
                  alt="Warm, atmospheric modern restaurant interior with intimate lighting"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="bg-texture pointer-events-none absolute inset-0 opacity-70"
                />
                <span className="absolute left-5 top-5 border-l-2 border-accent bg-ink/75 px-4 py-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-cream backdrop-blur-sm">
                  The JP Point story
                </span>
              </div>

              <div className="absolute -bottom-12 -right-3 hidden h-44 w-40 overflow-hidden border border-line bg-card shadow-luxe sm:block lg:-right-10 lg:h-56 lg:w-52">
                <Image
                  src={photo("photo-1556911220-bff31c812dba", 800)}
                  alt="Chefs preparing dishes in an open kitchen"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>

              <span
                aria-hidden="true"
                className="absolute -left-8 top-16 hidden h-28 w-28 rounded-full border border-accent/30 lg:block"
              />
            </div>

            <span
              aria-hidden="true"
              style={{ writingMode: "vertical-rl" }}
              className="absolute -left-5 top-1/2 hidden -translate-y-1/2 text-[0.58rem] uppercase tracking-[0.4em] text-muted/60 lg:block"
            >
              Est. 2026 — Asian kitchen &amp; bar
            </span>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pt-20">
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="mt-7 font-heading text-[clamp(3rem,5.8vw,5.6rem)] font-medium uppercase leading-[0.88] tracking-[-0.02em] text-cream">
              The art of
              <br />
              <span className="text-outline">breaking</span>
              <br />
              tradition<span className="text-accent">.</span>
            </h2>

            <div className="mt-8 h-px w-20 bg-accent" />

            <p className="mt-8 text-sm leading-[1.95] text-muted sm:text-base">
              JP Point is where the energy of modern Asian dining meets bold
              culinary creativity. Inspired by the diverse flavours of Asia, we
              bring together unexpected ingredients, contemporary techniques
              and unforgettable experiences.
            </p>
            <p className="mt-5 text-sm leading-[1.95] text-muted/80">
              Nothing here is ordinary. Every plate is a conversation between
              tradition and invention — designed to be remembered long after
              the last bite.
            </p>

            <div className="mt-10">
              <Button href="#experience" variant="outline" size="md">
                OUR PHILOSOPHY
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
