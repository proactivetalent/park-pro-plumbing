import { Open_Sans } from "next/font/google";
import { aboutPageApproach } from "@/data/aboutPageApproach";
import { aboutSpecialtySection } from "@/data/aboutSpecialtySection";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function AboutSpecializedSection() {
  return (
    <section className={`${openSans.className} bg-[#ffffff] py-12 sm:py-14 md:py-16 lg:py-20`}>
      <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <div className="grid min-w-0 items-center gap-8 sm:gap-10 md:grid-cols-2 md:items-start md:gap-8 lg:grid-cols-[480px_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div className="relative mx-auto w-full max-w-[min(100%,420px)] justify-self-center overflow-visible md:max-w-none md:justify-self-start">
            <div className="flex w-full justify-center overflow-visible py-6 sm:py-8 md:justify-start lg:justify-center">
              <div className="group relative mx-auto h-[260px] w-full max-w-[280px] overflow-visible rounded-[20px] bg-[#F39A06] transition-colors duration-500 hover:bg-transparent sm:h-[300px] sm:max-w-[320px] sm:rounded-[24px] sm:rotate-[3deg] md:mx-0 md:h-[360px] md:max-w-[min(100%,400px)] md:rotate-[6deg] lg:mx-auto lg:h-[420px] lg:max-w-[420px] lg:rounded-[30px]">
                <img
                  src="/about/about1.png"
                  alt="Park Pro Plumbing team providing specialized plumbing services"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[min(360px,calc(100vw-1.5rem))] w-[min(360px,calc(100vw-1.5rem))] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain transition-transform duration-500 ease-in-out sm:h-[400px] sm:w-[400px] md:h-[480px] md:w-[480px] lg:h-[550px] lg:w-[550px] sm:-rotate-[3deg] sm:group-hover:rotate-[7deg] md:-rotate-[6deg] md:group-hover:rotate-[8deg]"
                />
              </div>
            </div>
          </div>

          <div className="min-w-0 max-w-[840px] text-left text-neutral-900 lg:mx-0">
            <h2 className="text-balance text-[1.625rem] font-bold leading-[1.12] text-[#0f1f56] sm:text-[2rem] sm:leading-[1.1] md:text-[2.25rem] lg:text-[2.5rem] xl:text-[44px] xl:leading-[1.15]">
              {aboutSpecialtySection.heading}
            </h2>

            <ul className="mt-6 space-y-8 list-none sm:mt-8 sm:space-y-9 md:mt-10 md:space-y-10 lg:mt-12">
              {aboutSpecialtySection.items.map((item) => (
                <li key={item.title} className="flex gap-3 sm:gap-4 md:gap-5">
                  <span
                    className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[#0f1f56]"
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[16px] font-bold leading-snug text-[#0f1f56] sm:text-[17px] md:text-[18px] md:leading-snug lg:text-[19px]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-[15px] font-normal leading-[1.6] text-neutral-800 sm:mt-3 sm:text-[16px] sm:leading-[1.62] md:text-[17px] md:leading-[1.65] lg:text-[18px]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-[15px] leading-[1.6] text-neutral-800 sm:mt-10 sm:text-[16px] md:mt-12 md:text-[17px] md:leading-[1.65] lg:mt-14 lg:text-[18px]">
              {aboutSpecialtySection.closing}
            </p>
          </div>
        </div>

        <div className="mt-12 text-center sm:mt-16 md:mt-20 lg:mt-24">
          <h2 className="text-balance text-[1.625rem] font-bold leading-snug text-[#0f1f56] sm:text-2xl sm:leading-snug md:text-3xl lg:text-[2.5rem] xl:text-[44px]">
            {aboutPageApproach.title}
          </h2>
          <p className="mx-auto mt-6 max-w-[min(100%,52rem)] text-[15px] leading-relaxed text-neutral-900 sm:mt-8 sm:text-[16px] md:mt-10 md:text-[17px] md:leading-[1.65] lg:text-[18px]">
            {aboutPageApproach.body}
          </p>
        </div>
      </div>
    </section>
  );
}
