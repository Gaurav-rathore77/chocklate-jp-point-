import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Chef } from "@/components/sections/chef";
import { Experience } from "@/components/sections/experience";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Location } from "@/components/sections/location";
import { Menu } from "@/components/sections/menu";
import { Reservation } from "@/components/sections/reservation";
import { Story } from "@/components/sections/story";
import { Testimonials } from "@/components/sections/testimonials";
import { ExperienceBlocks } from "@/components/sections/why-us";
import { ScrollProgress } from "@/components/ui/scroll-progress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Story />
        <Experience />
        <ExperienceBlocks />
        <Menu />
        <Chef />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Location />
      </main>
      <Footer />
    </>
  );
}
