"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Our Story", href: "#story", id: "story" },
  { label: "Menu", href: "#menu", id: "menu" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const position = window.scrollY + 160;
      let current = "home";
      for (const item of navigation) {
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= position) current = item.id;
      }
      setActive(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = menuOpen ? "hidden" : "";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-out",
        scrolled || menuOpen
          ? "border-line bg-ink/92 backdrop-blur-lg"
          : "border-line/60 bg-ink/45 backdrop-blur-md",
      )}
    >
      <nav
        aria-label="Main navigation"
        className="relative z-50 mx-auto grid h-20 w-full max-w-[1440px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 lg:h-[88px] lg:grid-cols-[1fr_auto_1fr] lg:px-12 xl:px-16"
      >
        <Link
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="justify-self-start font-heading text-[1.6rem] font-medium uppercase leading-none tracking-[0.08em] text-cream transition-colors duration-300 hover:text-accent sm:text-[1.9rem]"
          aria-label="JP Point — home"
        >
          JP<span className="text-accent">Point</span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex lg:justify-self-center xl:gap-10">
          {navigation.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={active === item.id ? "page" : undefined}
                className={cn(
                  "group relative block py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300",
                  active === item.id
                    ? "text-accent"
                    : "text-cream/75 hover:text-cream",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-full origin-left bg-accent transition-transform duration-300 ease-out",
                    active === item.id
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden justify-self-end lg:block">
          <Button href="#reserve" variant="primary" size="sm">
            BOOK A TABLE
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center justify-self-end border border-line text-cream transition-colors duration-300 hover:border-accent hover:text-accent lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ opacity: 0, rotate: 45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -45 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="h-5 w-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* A thin signature line anchors the translucent bar. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-accent/60"
        />
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease }}
            className="fixed inset-0 z-[70] flex flex-col justify-center bg-ink/98 px-6 pb-10 pt-24 backdrop-blur-xl sm:px-10 lg:hidden"
          >
            <div className="bg-texture pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative flex items-center justify-between px-1 pb-4">
              <span className="font-heading text-2xl uppercase tracking-[0.1em] text-cream">
                JP<span className="text-accent">Point</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center border border-line text-cream transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.06,
                    delayChildren: 0.1,
                  },
                },
              }}
              className="relative border-t border-line"
            >
              {navigation.map((item, index) => (
                <motion.li
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.5, ease },
                    },
                  }}
                  className="border-b border-line"
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-5 py-4 font-heading text-4xl uppercase tracking-tight text-cream transition-colors duration-300 hover:text-accent sm:text-5xl"
                  >
                    <span className="text-xs font-semibold tracking-[0.2em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            <div className="relative mt-9">
              <p className="mb-4 text-[0.62rem] uppercase tracking-[0.3em] text-muted">
                Bold flavours. Darker moods.
              </p>
              <Button
                href="#reserve"
                variant="primary"
                size="lg"
                className="w-full"
                onLinkClick={() => setMenuOpen(false)}
              >
                BOOK A TABLE
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
