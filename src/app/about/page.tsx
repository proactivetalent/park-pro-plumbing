import type { Metadata } from "next";
import AboutOurPromiseToYouSection from "@/components/AboutOurPromiseToYouSection";
import AboutPageCtaSection from "@/components/AboutPageCtaSection";
import AboutPageHero from "@/components/AboutPageHero";
import AboutPageIntroSection from "@/components/AboutPageIntroSection";
import AboutSpecializedSection from "@/components/AboutSpecializedSection";
import AboutThreePrinciplesSection from "@/components/AboutThreePrinciplesSection";

export const metadata: Metadata = {
  title: "About Us | Park Pro Plumbing",
  description:
    "Learn about Park Pro Plumbing — licensed interior plumbing and heating specialists serving Brooklyn and New York City.",
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      <AboutPageHero />
      <AboutPageIntroSection />
      <AboutSpecializedSection />
      <AboutThreePrinciplesSection />
      <AboutOurPromiseToYouSection />
      <AboutPageCtaSection />
    </main>
  );
}
