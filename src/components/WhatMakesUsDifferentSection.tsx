import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const bullets = [
  "From a minor fixture repair to a full building repipe, we approach every challenge with the same dedication and precision.",
  "Our plumbers are licensed, experienced, and genuinely passionate about delivering expert results on every job — big or small.",
  "We believe quality plumbing should be accessible. Our rates are fair, transparent, and competitive without ever compromising workmanship.",
  "We do not believe in quick fixes. Every project is built to last, giving you peace of mind and long-term value.",
  "We offer specialized plumbing and heating services that are difficult to find in most areas of Brooklyn and across NYC.",
  "Whether in your home or place of business, we treat your space with the same care we would our own — clean, tidy, and professional.",
];

export default function WhatMakesUsDifferentSection() {
  return (
    <section className={`${openSans.className} bg-white py-12 sm:py-14 md:py-16 lg:py-20`}>
      <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <div className="grid min-w-0 grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="relative mx-auto w-full max-w-[min(100%,420px)] justify-self-center overflow-visible md:max-w-none md:justify-self-start">
            <div className="flex w-full justify-center overflow-visible py-6 sm:py-8 md:justify-start lg:justify-center">
              <div className="group relative mx-auto h-[260px] w-full max-w-[280px] overflow-visible rounded-[20px] bg-[#F39A06] transition-colors duration-500 hover:bg-transparent sm:h-[300px] sm:max-w-[320px] sm:rounded-[24px] sm:rotate-[3deg] md:mx-0 md:h-[360px] md:max-w-[min(100%,400px)] md:rotate-[6deg] lg:mx-auto lg:h-[420px] lg:max-w-[420px] lg:rounded-[30px]">
                <img
                  src="/home/home2.png"
                  alt="Park Pro Plumbing team at work"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[min(360px,calc(100vw-1.5rem))] w-[min(360px,calc(100vw-1.5rem))] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain transition-transform duration-500 ease-in-out sm:h-[400px] sm:w-[400px] md:h-[480px] md:w-[480px] lg:h-[550px] lg:w-[550px] sm:-rotate-[3deg] sm:group-hover:rotate-[7deg] md:-rotate-[6deg] md:group-hover:rotate-[10deg]"
                />
              </div>
            </div>
          </div>

          <div className="min-w-0 text-[#111827] md:pt-1">
            <h2 className="text-balance text-[1.625rem] font-bold leading-tight text-[#001F3F] sm:text-2xl md:text-3xl lg:text-4xl">
              What makes us different?
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-black sm:mt-5 sm:text-[17px] lg:mt-5 lg:text-[18px]">
              We exist for the customer — and it shows in everything we do.
            </p>
            <ul className="mt-6 list-disc space-y-3 pl-4 text-[15px] leading-relaxed marker:text-black sm:mt-8 sm:space-y-4 sm:pl-5 sm:text-[16px] lg:mt-8 lg:space-y-5 lg:text-[17px]">
              {bullets.map((text, index) => (
                <li key={index}>{text}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
