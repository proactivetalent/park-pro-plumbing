import { Open_Sans } from "next/font/google";
import { aboutPageCta } from "@/data/aboutPageCta";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const buttonClassName =
  "inline-flex w-full min-w-0 items-center justify-center rounded-[8px] border border-[#c97f08] bg-gradient-to-b from-[#fbc94a] to-[#e89a0f] px-5 py-3 text-[14px] font-bold text-white shadow-[0_6px_16px_rgba(200,120,0,0.38)] transition hover:brightness-[0.97] active:brightness-95 sm:w-auto sm:min-w-[160px] sm:px-8 sm:py-3.5 sm:text-[15px]";

/**
 * Centered pale-blue CTA card at the end of `/about`, after `AboutOurPromiseToYouSection`.
 * Copy: `src/data/aboutPageCta.ts`.
 */
export default function AboutPageCtaSection() {
  return (
    <section className={`${openSans.className} bg-white py-12 sm:py-14 md:py-16 lg:py-20`}>
      <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <div className="rounded-[20px] bg-[#eef6fc] px-4 py-8 text-center shadow-sm sm:rounded-[24px] sm:px-6 sm:py-10 md:rounded-[28px] md:px-10 md:py-12 lg:rounded-[32px] lg:px-14 lg:py-14">
          <h2 className="text-balance text-[1.375rem] font-bold leading-tight text-[#0f1f56] sm:text-2xl sm:leading-snug md:text-3xl md:leading-tight lg:text-[2.5rem] xl:text-[42px] xl:leading-tight">
            {aboutPageCta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[min(100%,820px)] text-pretty text-[15px] leading-relaxed text-[#1f2d42] sm:mt-6 sm:text-[16px] md:mt-8 md:text-[17px] md:leading-[1.65] lg:text-[18px]">
            {aboutPageCta.body}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 md:mt-12 md:gap-5">
            <a href={aboutPageCta.primaryHref} className={buttonClassName}>
              {aboutPageCta.primaryLabel}
            </a>
            <a href={aboutPageCta.secondaryHref} className={buttonClassName}>
              {aboutPageCta.secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
