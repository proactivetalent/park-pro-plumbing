import Image from "next/image";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function ServicesHero() {
  return (
    <section className={`${openSans.className} relative isolate min-w-0 bg-[#0f1a2e]`}>
      {/* Below lg: 50% taller frame than 32/27 (aspect 64/81); image covers. lg+: 16:9 + contain. */}
      <div className="relative mx-auto w-full min-w-0 max-w-[min(100%,calc(100svh*64/81))] overflow-hidden bg-[#1a2837] max-lg:aspect-[64/81] lg:max-w-[min(100%,calc(100svh*16/9))] lg:aspect-video">
        <Image
          src="/services/hero.webp"
          alt="Licensed plumber working on piping"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center lg:object-cover"
        />
        <div
          className="absolute inset-0 bg-[rgb(30_45_65)]/60"
          aria-hidden
        />

        <div className="absolute inset-0 z-10 mx-auto flex min-h-0 min-w-0 max-w-[900px] flex-col items-center justify-center px-4 pb-28 text-center text-white sm:px-6 max-lg:justify-start max-lg:pt-44 max-lg:pb-32 sm:max-lg:pt-48 lg:px-6 lg:pb-28 lg:pt-32">
          <h1 className="text-balance text-[1.375rem] font-bold leading-[1.12] tracking-tight sm:text-2xl sm:leading-[1.12] md:text-3xl md:leading-[1.14] lg:text-4xl lg:leading-[1.15] xl:text-[2.75rem] 2xl:text-[3.25rem]">
            Comprehensive Interior Plumbing &amp; Heating Services
          </h1>
          <p className="mt-4 max-w-[640px] text-pretty text-[15px] leading-relaxed text-white/95 sm:mt-5 sm:text-base md:mt-6 md:text-[17px] lg:mt-6 lg:text-lg">
            No job is too simple or too complex for the team that exists for the customer. From
            domestic water systems to gas piping and unique heating specialties.
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[72px] sm:h-[90px] lg:h-[110px]">
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,90 C180,90 180,20 360,20 C540,20 540,90 720,90 C900,90 900,20 1080,20 C1260,20 1260,90 1440,90 L1440,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
