import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import CorePlumbingServicesSection from "@/components/CorePlumbingServicesSection";
import ServicesHero from "@/components/ServicesHero";
import ServicesSpecializedSection from "@/components/ServicesSpecializedSection";
import ServicesChooseParkProSection from "@/components/ServicesChooseParkPro";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const ctaBtnClass =
  "inline-flex w-full items-center justify-center rounded-[8px] bg-[#f4b317] px-5 py-3 text-[14px] font-bold text-white shadow-[0_6px_12px_rgba(244,179,23,0.35)] transition hover:bg-[#e2a100] sm:w-auto sm:px-7 sm:text-[15px]";

export const metadata: Metadata = {
  title: "Services | Park Pro Plumbing",
  description:
    "Comprehensive interior plumbing and heating services for NYC properties — water systems, gas piping, and specialty heating.",
};

export default function ServicesPage() {
  return (
    <main className="flex-1 bg-white">
      <ServicesHero />

      <ServicesSpecializedSection />

      <CorePlumbingServicesSection />

      <ServicesChooseParkProSection />

      <section className={`${openSans.className} bg-white pb-12 sm:pb-14 md:pb-16 lg:pb-20`}>
        <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
          <div className="mt-8 rounded-[10px] bg-white px-4 py-5 sm:mt-10 sm:rounded-[12px] sm:px-6 sm:py-6 md:px-10 md:py-6 lg:mt-12">
            <div className="flex min-w-0 flex-col items-stretch justify-between gap-6 md:flex-row md:items-center">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#2a76c6] sm:text-[12px] sm:tracking-[1.6px]">
                  Request an appointment
                </p>
                <h3 className="mt-2 text-balance text-[1.25rem] font-bold leading-[1.25] text-[#0f1f56] sm:text-2xl sm:leading-snug md:text-3xl md:leading-[1.2] lg:text-4xl xl:text-[44px] xl:leading-[1.25]">
                  Contact us today to schedule your service or request a free estimate.
                </h3>
              </div>

              <div className="flex w-full min-w-0 shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4 md:justify-end">
                <a href="#" className={ctaBtnClass}>
                  Call us now
                </a>
                <a href="#" className={ctaBtnClass}>
                  Get a Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
