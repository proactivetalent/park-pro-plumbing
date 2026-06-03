import Image from "next/image";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/**
 * Hero for `/contact`. Taller mobile/tablet frame than other inner heroes to fit subtitle copy.
 * `lg+`: 16:9 frame with centered content and bottom wave.
 */
export default function ContactPageHero() {
  return (
    <section className={`${openSans.className} relative isolate min-w-0 overflow-x-clip bg-[#0f1a2e]`}>
      <div className="relative mx-auto w-full min-w-0 overflow-hidden bg-[#1a2837] max-lg:aspect-[64/92] max-lg:min-h-[min(520px,88svh)] sm:max-lg:min-h-[min(560px,90svh)] md:max-lg:min-h-[min(600px,92svh)] lg:aspect-video lg:max-w-[min(100%,calc(100svh*16/9))]">
        <Image
          src="/contact/hero.webp"
          alt="Plumber working on a chrome faucet with a wrench"
          fill
          sizes="100vw"
          priority
          className="object-cover object-[center_35%] sm:object-center lg:object-cover"
        />
        <div className="absolute inset-0 bg-[rgb(30_45_65)]/60" aria-hidden />

        <div className="absolute inset-0 z-10 mx-auto flex w-full min-h-0 min-w-0 max-w-[min(100%,900px)] flex-col items-center justify-center px-4 text-center text-white sm:px-6 max-lg:justify-start max-lg:gap-2 max-lg:pt-[10.25rem] max-lg:pb-[9.25rem] sm:max-lg:gap-2.5 sm:max-lg:pt-44 sm:max-lg:pb-[10rem] md:max-lg:gap-3 md:max-lg:px-8 md:max-lg:pt-48 md:max-lg:pb-44 lg:gap-0 lg:px-6 lg:pb-28 lg:pt-32">
          <h1 className="text-balance text-[1.25rem] font-bold leading-[1.15] tracking-tight sm:text-2xl sm:leading-[1.12] md:text-3xl md:leading-[1.14] lg:text-4xl lg:leading-[1.15] xl:text-[2.75rem] 2xl:text-[3.25rem]">
            Park Pro Plumbing Contact
          </h1>
          <p className="max-w-[min(100%,34rem)] text-pretty text-[15px] font-semibold leading-snug text-white sm:text-[16px] sm:leading-relaxed md:text-[17px] lg:mt-4 lg:text-lg lg:leading-relaxed">
            We&apos;re Here to Help with Your Plumbing Needs
          </p>
          <p className="max-w-[min(100%,34rem)] text-pretty text-[14px] leading-[1.55] text-white/95 sm:text-[15px] sm:leading-relaxed md:text-base md:leading-relaxed lg:mt-3 lg:text-[17px] lg:leading-relaxed xl:text-lg">
            Whether you need emergency repairs, a new installation, or a routine inspection, our
            licensed plumbers are ready to serve you. Reach out today for a free estimate or to
            schedule a site visit.
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[56px] sm:h-[72px] md:h-[90px] lg:h-[110px]">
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
