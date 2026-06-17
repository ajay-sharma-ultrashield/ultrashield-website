import { Navbar } from "@/components/navbar";
import Hero from '../components/hero';
import TrustedBy from "@/components/TrustedBy";
import WhatWeBuild from "@/components/WhatWeBuild";
import AICapabilities from "@/components/AIcapabilities";
import WhyUltrashield from "@/components/WhyUltrashield";
import DevelopmentProcess from "@/components/Developmentprocess";
import TechStackDiagram from "@/components/Techstack";



export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-[#0a0a0a]">
          <Hero />
          <TrustedBy/>
          <WhatWeBuild/>
          <AICapabilities/>
          <WhyUltrashield/>
          {/* <DevelopmentProcess/> */}
          <TechStackDiagram/>
      </main>
    </>
  );
}