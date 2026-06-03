import Image from "next/image";
import { Open_Sans } from "next/font/google";
import { contactServiceAreas } from "@/data/contactServiceAreas";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const wavePath =
  "M0,90 C180,90 180,20 360,20 C540,20 540,90 720,90 C900,90 900,20 1080,20 C1260,20 1260,90 1440,90 L1440,120 L0,120 Z";

export default function ContactServiceAreasSection() {
  return (
    <section
      className={`${openSans.className} relative isolate bg-[#E5F3FC] pt-16 pb-14 sm:pt-20 sm:pb-16 md:pt-24 md:pb-20 lg:pt-28 lg:pb-24`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[56px] rotate-180 sm:h-[72px] md:h-[90px] lg:h-[110px]">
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
        <div className="text-center">
          <h2 className="text-balance text-[1.75rem] font-bold text-[#0f1f56] sm:text-3xl md:text-[2.25rem] lg:text-[2.5rem]">
            {contactServiceAreas.title}
          </h2>
          <p className="mt-3 text-pretty text-[15px] leading-relaxed text-[#1f2d42] sm:mt-4 sm:text-[16px] md:text-[17px] lg:text-[18px]">
            {contactServiceAreas.subtitle}
          </p>
        </div>

        <ul className="mt-10 flex flex-wrap items-start justify-center gap-x-6 gap-y-10 sm:mt-12 sm:gap-x-8 md:mt-14 md:gap-x-10 lg:gap-x-12">
          {contactServiceAreas.boroughs.map((borough) => (
            <li
              key={borough.name}
              className="group flex w-[min(100%,148px)] flex-col items-center sm:w-[160px] md:w-[172px] lg:w-[180px]"
            >
              {/*
               * Wrapper lifts the whole card upward on hover.
               * The ring is positioned here — outside overflow-hidden —
               * so it's visible beyond the circle boundary.
               */}
              <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-2">

                {/*
                 * Image circle — on hover, a layered box-shadow creates
                 * a soft ambient halo that blooms outward from the border.
                 * No extra element needed; the existing border stays as-is.
                 */}
                <div
                  className="
                    relative h-[132px] w-[132px] shrink-0 overflow-hidden rounded-full
                    border-[3px] border-[#F39A06]
                    bg-white
                    shadow-sm
                    transition-all duration-500 ease-out
                    group-hover:shadow-[0_0_0_5px_rgba(243,154,6,0.18),0_0_28px_10px_rgba(243,154,6,0.18),0_14px_32px_rgba(0,0,0,0.12)]
                    sm:h-[148px] sm:w-[148px]
                    md:h-[160px] md:w-[160px]
                    lg:h-[172px] lg:w-[172px]
                  "
                >
                  {/* Image zooms in on hover */}
                  <Image
                    src={borough.image}
                    alt={`${borough.name} service area`}
                    fill
                    sizes="(max-width: 640px) 132px, (max-width: 1024px) 160px, 172px"
                    className="
                      object-cover
                      transition-transform duration-700 ease-out
                      group-hover:scale-110
                    "
                  />

                  {/*
                   * Shimmer sweep — a diagonal white band slides across
                   * the image from left to right on hover.
                   */}
                  <span
                    aria-hidden="true"
                    className="
                      absolute inset-0 z-10
                      -translate-x-full skew-x-[-20deg]
                      bg-gradient-to-r from-transparent via-white/30 to-transparent
                      transition-transform duration-700 ease-in-out
                      group-hover:translate-x-full
                    "
                  />

                  {/*
                   * Subtle dark vignette at the bottom — always present,
                   * fades out slightly on hover to let the image breathe.
                   */}
                  <span
                    aria-hidden="true"
                    className="
                      absolute inset-x-0 bottom-0 h-1/3
                      bg-gradient-to-t from-black/20 to-transparent
                      transition-opacity duration-500
                      group-hover:opacity-0
                    "
                  />
                </div>
              </div>

              {/*
               * Borough name slides up ~2px and darkens to brand navy on hover.
               */}
              <p
                className="
                  mt-3 text-center text-[15px] font-bold text-[#111827]
                  transition-all duration-300 ease-out
                  group-hover:-translate-y-1 group-hover:text-[#0B183D]
                  sm:mt-4 sm:text-[16px] md:text-[17px]
                "
              >
                {borough.name}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}