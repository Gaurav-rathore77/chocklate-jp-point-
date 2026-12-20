import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { siteDetails } from "@/lib/site-details";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const menuLinks = [
  { label: "Sushi", href: "#menu" },
  { label: "Ramen", href: "#menu" },
  { label: "Asian Starters", href: "#menu" },
  { label: "Mains", href: "#menu" },
  { label: "Desserts", href: "#menu" },
  { label: "Drinks", href: "#menu" },
];

const socials = ["Instagram", "Facebook", "YouTube"];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="bg-texture pointer-events-none absolute inset-0 opacity-60" />

      <Container className="relative pt-20 sm:pt-24">
        <div className="flex flex-col gap-4 border-b border-line pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-accent">
              Modern Asian Kitchen &amp; Bar
            </p>
            <p className="mt-4 font-heading text-[clamp(3.4rem,12vw,11rem)] font-medium uppercase leading-[0.78] tracking-[-0.03em] text-cream">
              JP<span className="text-accent">Point</span>
            </p>
          </div>
          <p className="font-heading text-xl uppercase tracking-[0.14em] text-muted lg:pb-2 lg:text-2xl">
            Bold flavours. Darker moods.
          </p>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div>
            <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-cream">
              Navigate
            </h3>
            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-accent"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-cream">
              The Menu
            </h3>
            <ul className="mt-6 space-y-3">
              {menuLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-accent"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="h-3 w-3 opacity-0 transition-opacity duration-300 hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-cream">
              Find Us
            </h3>
            <address className="mt-6 space-y-3 text-sm not-italic leading-relaxed text-muted">
              <p>{siteDetails.address}</p>
              <p>{siteDetails.phone}</p>
              <p>{siteDetails.email}</p>
              <p className="pt-1 text-cream/60">{siteDetails.hours}</p>
            </address>
            <Link
              href="#reserve"
              className="mt-6 inline-flex items-center gap-2 border-b border-accent pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent transition-colors duration-300 hover:text-cream"
            >
              Reserve a table
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div>
            <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-cream">
              Follow
            </h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map((social) => (
                <li key={social}>
                  <span
                    title="Placeholder — add your social profile before launch"
                    className="inline-flex cursor-default items-center border border-line px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    {social}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-xs text-xs leading-relaxed text-muted/70">
              Sample content and placeholder details — replace before launch.
            </p>
          </div>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-3 py-6 text-[0.68rem] uppercase tracking-[0.16em] text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 JP Point. All rights reserved.</p>
          <p>Modern Asian Kitchen &amp; Bar</p>
          <Link
            href="#home"
            className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-accent"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Container>
      </div>
    </footer>
  );
}
