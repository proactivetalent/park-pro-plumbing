import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const ctaBtnClass =
  "inline-flex w-full items-center justify-center rounded-[8px] bg-[#f4b317] px-5 py-3 text-[14px] font-bold text-white shadow-[0_6px_12px_rgba(244,179,23,0.35)] transition hover:bg-[#e2a100] sm:w-auto sm:px-7 sm:text-[15px]";

export default function ParkProPromiseSection() {
  return (
    <section className={`${openSans.className} bg-white pb-12 sm:pb-14 md:pb-16 lg:pb-20`}>
      <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <div className="rounded-[16px] bg-[#d6e7f3] px-4 py-7 text-center sm:rounded-[20px] sm:px-6 sm:py-8 md:px-10 md:py-10 lg:rounded-[24px] lg:px-12">
          <h2 className="text-balance text-[1.625rem] font-bold leading-tight text-[#0f1f56] sm:text-3xl sm:leading-[1.15] md:text-4xl lg:text-[2.75rem] xl:text-[50px] xl:leading-tight">
            The Park Pro Promise
          </h2>
          <p className="mx-auto mt-4 max-w-[1200px] text-[15px] leading-relaxed text-[#1f2d42] sm:mt-5 sm:text-[16px] md:mt-6 md:text-[17px] lg:text-[18px] xl:text-[20px]">
            Do not leave your plumbing to chance. Whether you need a routine repair, a complex gas
            line installation, or a complete interior repipe, our team is ready to deliver superior
            service at a price you can afford.
          </p>
          <p className="mx-auto mt-4 max-w-[1200px] text-[15px] leading-relaxed text-[#1f2d42] sm:mt-5 sm:text-[16px] md:mt-6 md:text-[17px] lg:text-[18px] xl:text-[20px]">
            Proudly serving Brooklyn, Manhattan, Queens, The Bronx, Staten Island, and all of New
            York City.
          </p>
        </div>

        <div className="mt-6 rounded-[10px] bg-white px-4 py-5 sm:mt-8 sm:rounded-[12px] sm:px-6 sm:py-6 md:px-10 md:py-6">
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
  );
}
