import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function Gallery() {
  return (
    <Section
      id="gallery"
      tone="ink"
      index="06"
      aria-label="JP Point photo gallery"
      className="scroll-mt-24"
    >
      <Container className="relative">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Inside JP Point</Eyebrow>
            <h2 className="mt-6 font-heading text-[clamp(3.2rem,6.8vw,6.8rem)] font-medium uppercase leading-[0.86] tracking-[-0.02em] text-cream">
              Inside the world
              <br />
              <span className="text-outline">of JP Point.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.9] text-muted lg:pb-2">
            A visual diary of the room, the craft and the details that make a
            night worth remembering.
          </p>
        </Reveal>

        <div className="mt-14">
          <GalleryGrid />
        </div>
      </Container>
    </Section>
  );
}
