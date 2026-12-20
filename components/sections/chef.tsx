import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { photo } from "@/lib/images";

export function Chef() {
  return (
    <Section
      id="chef"
      tone="card"
      index="05"
      aria-label="Meet the chef"
      className="scroll-mt-24 overflow-hidden"
    >
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative ml-0 lg:ml-4">
              <div className="relative aspect-[4/5] overflow-hidden border border-line bg-ink">
                <Image
                  src={photo("photo-1583394293214-28ded15ee548", 1400)}
                  alt="Professional chef in a white jacket standing in the kitchen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="bg-texture pointer-events-none absolute inset-0 opacity-70"
                />
                <span className="absolute bottom-5 left-5 border-l-2 border-accent bg-ink/75 px-4 py-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-cream backdrop-blur-sm">
                  The person behind the plate
                </span>
              </div>

              <div className="absolute -bottom-10 -right-2 hidden h-40 w-36 overflow-hidden border border-line bg-ink sm:block lg:-right-8 lg:h-48 lg:w-44">
                <Image
                  src={photo("photo-1577219491135-ce391730fb2c", 700)}
                  alt="Chef at work in a professional kitchen"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7 lg:pt-10">
            <Eyebrow>The Chef</Eyebrow>
            <h2 className="mt-7 font-heading text-[clamp(3rem,6vw,6rem)] font-medium uppercase leading-[0.87] tracking-[-0.02em] text-cream">
              Behind every
              <br />
              <span className="text-outline">great flavour.</span>
            </h2>

            <div className="mt-8 h-px w-20 bg-accent" />

            <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-heading text-3xl uppercase tracking-tight text-cream sm:text-4xl">
                Chef [Name]
              </p>
              <span className="text-[0.6rem] uppercase tracking-[0.28em] text-accent">
                Placeholder — add your chef&apos;s name
              </span>
            </div>

            <p className="mt-6 text-sm leading-[1.95] text-muted sm:text-base">
              Our culinary philosophy is simple: respect the ingredient, then
              give it a reason to surprise you. Asian traditions provide the
              foundation; contemporary technique and an restless curiosity push
              every dish somewhere new.
            </p>
            <p className="mt-4 text-sm leading-[1.95] text-muted/80">
              This is a sample profile for demonstration. Replace the name,
              biography and image with your real chef before launch — no
              credentials or awards have been invented here.
            </p>

            <div className="mt-10 border border-line bg-ink/60 p-4 sm:p-5">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-accent">
                Featured signature dish
              </p>
              <div className="mt-4 flex items-center gap-4">
                <div className="relative h-24 w-28 shrink-0 overflow-hidden border border-line sm:h-28 sm:w-36">
                  <Image
                    src={photo("photo-1579871494447-9811cf80d66c", 700)}
                    alt="Dragon roll sushi platter, the featured signature dish"
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-2xl uppercase tracking-tight text-cream sm:text-3xl">
                    Dragon Roll
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Layered seafood, avocado and house glaze.
                  </p>
                  <p className="mt-2 font-heading text-lg text-accent">₹429</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
