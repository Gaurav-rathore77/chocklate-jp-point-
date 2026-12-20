"use client";

import { Clock, Info, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { siteDetails } from "@/lib/site-details";

function Detail({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex items-start gap-4 border-b border-line py-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-line text-accent">
        {icon}
      </span>
      <div>
        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-accent">
          {label}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-cream/85">{children}</p>
      </div>
    </li>
  );
}

export function Location() {
  const [feedback, setFeedback] = useState<string | null>(null);
  const mapQuery = encodeURIComponent(siteDetails.mapQuery);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <Section
      id="contact"
      tone="charcoal"
      index="09"
      aria-label="Location and contact details"
      className="scroll-mt-24"
    >
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>Location &amp; Hours</Eyebrow>
            <h2 className="mt-7 font-heading text-[clamp(3.2rem,6.4vw,6.2rem)] font-medium uppercase leading-[0.87] tracking-[-0.02em] text-cream">
              Find us
              <br />
              <span className="text-outline">after dark.</span>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-[1.9] text-muted">
              All placeholder details below. Replace them with your real address,
              contact information and opening hours before launch.
            </p>

            <ul className="mt-10 border-t border-line">
              <Detail
                icon={<MapPin className="h-4 w-4" aria-hidden="true" />}
                label="Address / placeholder"
              >
                {siteDetails.address}
              </Detail>
              <Detail
                icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                label="Phone / placeholder"
              >
                {siteDetails.phone}
              </Detail>
              <Detail
                icon={<Mail className="h-4 w-4" aria-hidden="true" />}
                label="Email / placeholder"
              >
                {siteDetails.email}
              </Detail>
              <Detail
                icon={<Clock className="h-4 w-4" aria-hidden="true" />}
                label="Opening hours / sample"
              >
                {siteDetails.hours}
              </Detail>
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[52px] items-center justify-center gap-3 rounded-[2px] bg-accent px-7 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:bg-accent-soft"
              >
                Get Directions
                <Navigation
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <Button
                variant="outline"
                onClick={() =>
                  setFeedback(
                    `Demo — replace ${siteDetails.phone} with a real phone number to enable calling.`,
                  )
                }
              >
                Call Us
                <Phone className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            {feedback && (
              <p
                role="status"
                className="mt-5 flex items-start gap-2 border-l-2 border-accent bg-ink/60 px-4 py-3 text-xs leading-relaxed text-muted"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {feedback}
              </p>
            )}
          </div>

          <div className="relative h-[380px] overflow-hidden border border-line bg-ink sm:h-[480px]">
            <iframe
              title="Map preview — replace with your restaurant address"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale-[35%] contrast-[1.1]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink via-ink/70 to-transparent px-5 py-6">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-accent">
                  Map preview
                </p>
                <p className="mt-1 font-heading text-lg uppercase tracking-tight text-cream">
                  Replace with your address
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-accent text-accent">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
