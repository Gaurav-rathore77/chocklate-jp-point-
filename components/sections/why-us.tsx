import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

type ExperienceBlock = {
  number: string;
  title: string;
  description: string;
};

const blocks: ExperienceBlock[] = [
  {
    number: "01",
    title: "Bold Ingredients",
    description: "Unexpected flavours and exciting combinations.",
  },
  {
    number: "02",
    title: "Freshly Prepared",
    description: "Every dish prepared with attention and care.",
  },
  {
    number: "03",
    title: "Modern Techniques",
    description: "A creative approach to Asian-inspired cuisine.",
  },
  {
    number: "04",
    title: "Immersive Ambience",
    description: "A dining environment designed to create memorable moments.",
  },
];

export function ExperienceBlocks() {
  return (
    <Section
      id="approach"
      tone="charcoal"
      index="03"
      aria-label="The JP Point experience"
      className="scroll-mt-24"
    >
      <Container className="relative">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>The JP Point Experience</Eyebrow>
            <h2 className="mt-6 font-heading text-[clamp(3rem,6vw,6rem)] font-medium uppercase leading-[0.88] tracking-[-0.02em] text-cream">
              Built
              <br />
              <span className="text-outline">differently.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.9] text-muted">
            Four commitments shape everything we do — from the first ingredient
            to the moment you leave.
          </p>
        </Reveal>

        <div className="mt-16 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {blocks.map((block, index) => (
            <Reveal key={block.number} delay={index * 0.08}>
              <article className="group relative h-full border-b border-line px-1 py-10 transition-colors duration-500 sm:border-r sm:px-6 lg:border-r lg:px-7 lg:py-12">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full"
                />
                <span className="block font-heading text-7xl leading-none text-outline transition-colors duration-500 group-hover:text-accent lg:text-8xl">
                  {block.number}
                </span>
                <h3 className="mt-8 font-heading text-2xl uppercase tracking-tight text-cream transition-colors duration-300 group-hover:text-accent sm:text-3xl">
                  {block.title}
                </h3>
                <div className="mt-4 h-px w-10 bg-line transition-all duration-500 group-hover:w-20 group-hover:bg-accent" />
                <p className="mt-5 max-w-xs text-sm leading-[1.85] text-muted">
                  {block.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
