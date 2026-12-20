import type { Metadata } from "next";
import { Manrope, Oswald } from "next/font/google";

import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oswald",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const description =
  "JP Point is a modern Asian kitchen and bar where bold flavours meet darker moods. Sushi, ramen and creative Asian fusion, served with an unexpected edge.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jppoint.example"),
  applicationName: "JP Point",
  alternates: { canonical: "/" },
  title: {
    default: "JP Point | Bold Flavours. Darker Moods.",
    template: "%s | JP Point",
  },
  description,
  keywords: [
    "JP Point",
    "modern Asian kitchen",
    "Asian fusion restaurant",
    "sushi",
    "ramen",
    "Asian starters",
    "craft drinks",
    "contemporary Japanese dining",
  ],
  authors: [{ name: "JP Point" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "JP Point",
    url: "/",
    title: "JP Point | Bold Flavours. Darker Moods.",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "JP Point | Bold Flavours. Darker Moods.",
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${oswald.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-ink font-body text-cream antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
