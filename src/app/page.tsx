import { Navbar } from "@/components/navbar";
import Hero from '../components/hero';
import TrustedBy from "@/components/TrustedBy";
import WhatWeBuild from "@/components/WhatWeBuild";
import AICapabilities from "@/components/AIcapabilities";



export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-[#0a0a0a]">
          <Hero />
          <TrustedBy/>
          <WhatWeBuild/>
          <AICapabilities/>
      </main>
    </>
  );
}