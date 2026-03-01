import { Hero } from "@/components/sections/Hero";
import { LogosBar } from "@/components/sections/LogosBar";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { NanoArchitecture } from "@/components/sections/NanoArchitecture";
import { DeploymentFrontiers } from "@/components/sections/DeploymentFrontiers";
import { NumbersBand } from "@/components/sections/NumbersBand";
import { Quote } from "@/components/sections/Quote";
import { Technology } from "@/components/sections/Technology";
import { Market } from "@/components/sections/Market";
import { Roadmap } from "@/components/sections/Roadmap";
import { Team } from "@/components/sections/Team";
import { Awards } from "@/components/sections/Awards";
import { NewsSection } from "@/components/sections/NewsSection";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { ContactSection } from "@/components/sections/ContactSection";
import { MapSection } from "@/components/sections/MapSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <LogosBar />
      <Problem />
      <Solution />
      <NanoArchitecture />
      <DeploymentFrontiers />
      <NumbersBand />
      <Quote />
      <Technology />
      <Market />
      <Roadmap />
      <Team />
      <Awards />
      <NewsSection />
      <CtaFinal />
      <ContactSection />
      <MapSection />
    </main>
  );
}
