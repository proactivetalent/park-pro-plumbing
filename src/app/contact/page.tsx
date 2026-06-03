import type { Metadata } from "next";
import ContactGetInTouchSection from "@/components/ContactGetInTouchSection";
import ContactPageHero from "@/components/ContactPageHero";
import ContactServiceAreasSection from "@/components/ContactServiceAreasSection";

export const metadata: Metadata = {
  title: "Contact | Park Pro Plumbing",
  description:
    "Contact Park Pro Plumbing for emergency repairs, installations, inspections, free estimates, and site visits across Brooklyn and New York City.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 bg-white">
      <ContactPageHero />
      <ContactGetInTouchSection />
      <ContactServiceAreasSection />
    </main>
  );
}
