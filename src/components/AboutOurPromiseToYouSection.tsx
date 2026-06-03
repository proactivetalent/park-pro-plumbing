import Image from "next/image";
import { Open_Sans } from "next/font/google";
import { aboutOurPromiseSection } from "@/data/aboutOurPromiseSection";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const wavePath =
  "M0,90 C180,90 180,20 360,20 C540,20 540,90 720,90 C900,90 900,20 1080,20 C1260,20 1260,90 1440,90 L1440,120 L0,120 Z";

/**
 * Light-blue “Our Promise to You” band with top/bottom waves. Placed at the end of `/about`.
 * Copy: `src/data/aboutOurPromiseSection.ts`.
 */
export default function AboutOurPromiseToYouSection() {
  return (
    <section
      className={`${openSans.className} relative isolate bg-[#E5F3FC] pt-20 pb-20 sm:pt-24 sm:pb-24 md:pt-28 md:pb-28 lg:pt-32 lg:pb-32`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[64px] rotate-180 sm:h-[80px] md:h-[96px] lg:h-[110px]">
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={wavePath} fill="white" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <div className="grid min-w-0 grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:items-start md:gap-8 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:gap-14 xl:gap-16">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[min(100%,420px)] overflow-hidden rounded-[20px] bg-slate-200 shadow-sm sm:max-w-[min(100%,440px)] sm:rounded-[24px] md:mx-0 md:max-w-none md:rounded-[28px] lg:max-w-none lg:rounded-[32px]">
            <Image
              src="/about/about3.png"
              alt="Plumber tightening a fitting on copper pipe with a wrench"
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 45vw, 480px"
              className="object-cover object-center"
            />
          </div>

          <div className="min-w-0 text-left text-neutral-900 md:pt-0.5 lg:pt-0">
            <h2 className="text-balance text-[1.625rem] font-bold leading-tight text-[#0f1f56] sm:text-[2rem] sm:leading-[1.1] md:text-[2.25rem] lg:text-[2.5rem] xl:text-[44px] xl:leading-[1.15]">
              {aboutOurPromiseSection.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-800 sm:mt-5 sm:text-[16px] md:mt-5 md:text-[17px] lg:text-[17px]">
              {aboutOurPromiseSection.intro}
            </p>

            <ul className="mt-6 list-none space-y-5 sm:mt-8 sm:space-y-6 md:mt-8 md:space-y-6 lg:mt-10">
              {aboutOurPromiseSection.items.map((item) => (
                <li key={item.title} className="flex gap-3 sm:gap-4 md:gap-5">
                  <span
                    className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[#0f1f56]"
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[16px] font-bold leading-snug text-[#0f1f56] sm:text-[17px] md:text-[18px] lg:text-[18px]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-[15px] font-normal leading-[1.6] text-neutral-800 sm:mt-2.5 sm:text-[16px] sm:leading-[1.62] md:text-[17px] md:leading-[1.65]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[64px] sm:h-[80px] md:h-[96px] lg:h-[110px]">
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={wavePath} fill="white" />
        </svg>
      </div>
    </section>
  );
}
