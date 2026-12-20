import { MenuGrid } from "@/components/menu/menu-grid";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function Menu() {
  return (
    <Section id="menu" aria-label="JP Point menu" index="04" className="scroll-mt-24">
      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <Reveal>
            <Eyebrow>The Menu</Eyebrow>
            <h2 className="mt-6 font-heading text-[clamp(3.2rem,7vw,7rem)] font-medium uppercase leading-[0.86] tracking-[-0.02em] text-cream">
              Made to be
              <br />
              <span className="text-outline">Remembered.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:pb-2">
            <span className="block h-px w-16 bg-accent" />
            <p className="mt-5 max-w-md text-sm leading-[1.9] text-muted">
              Sushi, ramen and the unexpected in between. A considered menu of
              bold Asian flavours, built to be shared and remembered.
            </p>
            <p className="mt-4 text-[0.62rem] uppercase tracking-[0.28em] text-accent">
              Filter by category
            </p>
          </Reveal>
        </div>

        <MenuGrid />
      </Container>
    </Section>
  );
}
