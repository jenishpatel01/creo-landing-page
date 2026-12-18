import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/sections/hero";
import { ScrollTyping } from "@/components/sections/scroll-typing";
import { LogoCloud } from "@/components/sections/logo-cloud";
import { Showcase } from "@/components/sections/showcase/showcase";
import { Features } from "@/components/sections/features/features";
import { Marquee } from "@/components/sections/marquee";
import { Workflow } from "@/components/sections/workflow";
import { Creators } from "@/components/sections/creators";
import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { ToolSprawl } from "@/components/sections/tool-sprawl";
import { DayInCreo } from "@/components/sections/day-in-creo";
import { UseCases } from "@/components/sections/use-cases";
import { Principles } from "@/components/sections/principles";
import { Roadmap } from "@/components/sections/roadmap";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <ScrollTyping />
        <LogoCloud />
        <Showcase />
        <ToolSprawl />
        <Features />
        <Marquee />
        <Workflow />
        <DayInCreo />
        <UseCases />
        <Creators />
        <Principles />
        <Pricing />
        <Roadmap />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
