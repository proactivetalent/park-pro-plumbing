import BusinessSection from "@/components/BusinessSection";
import Hero from "@/components/Hero";
import ParkProPromiseSection from "@/components/ParkProPromiseSection";
import SpecializedServicesSection from "@/components/SpecializedServicesSection";
import TrustSection from "@/components/TrustSection";
import WhatMakesUsDifferentSection from "@/components/WhatMakesUsDifferentSection";

export default function Home() {
  return (
    <main className="min-w-0 w-full flex-1 overflow-x-clip bg-white">
      <Hero />
      <BusinessSection />
      <TrustSection />
      <SpecializedServicesSection />
      <WhatMakesUsDifferentSection />
      <ParkProPromiseSection />
    </main>
  );
}
