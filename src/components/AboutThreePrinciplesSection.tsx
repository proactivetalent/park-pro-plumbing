import { Open_Sans } from "next/font/google";
import { aboutThreePrinciples } from "@/data/aboutThreePrinciples";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/**
 * “Three Core Principles” — text + orange-framed image. Sits after `AboutSpecializedSection`
 * on `/about`, before `AboutOurPromiseToYouSection`.
 */
export default function AboutThreePrinciplesSection() {
  return (
    <section className={`${openSans.className} bg-white py-12 sm:py-14 md:py-16 lg:py-20`}>
      <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <div className="grid min-w-0 grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:items-start md:gap-12 lg:gap-16">
          <div className="min-w-0 text-neutral-900 md:pt-1 lg:pt-0">
            <h2 className="text-balance text-[1.625rem] font-bold leading-tight text-[#0f1f56] sm:text-2xl md:text-3xl lg:text-4xl">
              {aboutThreePrinciples.title}
            </h2>

            <ul className="mt-6 list-disc space-y-3 pl-4 text-[15px] leading-relaxed text-neutral-800 marker:text-[#0f1f56] sm:mt-8 sm:space-y-4 sm:pl-5 sm:text-[16px] md:mt-8 md:space-y-5 md:text-[17px] lg:mt-8 lg:text-[18px]">
              {aboutThreePrinciples.bullets.map((text, index) => (
                <li key={index}>{text}</li>
              ))}
            </ul>

            <p className="mt-6 text-[15px] leading-relaxed text-neutral-900 sm:mt-8 sm:text-[16px] md:mt-8 md:text-[17px] lg:mt-8 lg:text-[18px]">
              {aboutThreePrinciples.closing}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[min(100%,420px)] justify-self-center overflow-visible md:max-w-none md:justify-self-start">
            <div className="flex w-full justify-center overflow-visible py-6 sm:py-8 md:justify-start lg:justify-center">
              <div className="group relative mx-auto h-[260px] w-full max-w-[280px] overflow-visible rounded-[20px] bg-[#F39A06] transition-colors duration-500 hover:bg-transparent sm:h-[300px] sm:max-w-[320px] sm:rounded-[24px] sm:rotate-[3deg] md:mx-0 md:h-[360px] md:max-w-[min(100%,400px)] md:rotate-[6deg] lg:mx-auto lg:h-[420px] lg:max-w-[420px] lg:rounded-[30px]">
                <img
                  src="/about/about2.png"
                  alt="Park Pro Plumbing team member"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[min(340px,calc(100vw-1.5rem))] w-[min(340px,calc(100vw-1.5rem))] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain transition-transform duration-500 ease-in-out sm:h-[380px] sm:w-[380px] md:h-[460px] md:w-[460px] lg:h-[520px] lg:w-[520px] sm:-rotate-[3deg] sm:group-hover:rotate-[7deg] md:-rotate-[6deg] md:group-hover:-rotate-[20deg]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
