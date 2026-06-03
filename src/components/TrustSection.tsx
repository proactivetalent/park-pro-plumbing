import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function TrustSection() {
  return (
    <section className={`${openSans.className} bg-white pb-12 sm:pb-16 lg:pb-20`}>
      <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <div className="relative overflow-hidden rounded-[16px] bg-[#E5F3FC] px-5 py-8 text-center sm:rounded-[20px] sm:px-8 sm:py-9 md:px-10 md:py-10 lg:rounded-[24px] lg:px-12 xl:px-14">
          <img
            src="/home/statue.png"
            alt=""
            aria-hidden
            className="pointer-events-none absolute left-2 top-1/2 hidden h-[72px] w-[72px] -translate-y-1/2 object-contain opacity-90 sm:left-3 sm:block sm:h-[88px] sm:w-[88px] md:left-5 md:h-[110px] md:w-[110px] lg:left-8 lg:h-[130px] lg:w-[130px] xl:left-10 xl:h-[150px] xl:w-[150px]"
          />

          <img
            src="/home/empire.png"
            alt=""
            aria-hidden
            className="pointer-events-none absolute right-2 top-1/2 hidden h-[72px] w-[72px] -translate-y-1/2 object-contain opacity-90 sm:right-3 sm:block sm:h-[88px] sm:w-[88px] md:right-5 md:h-[110px] md:w-[110px] lg:right-8 lg:h-[130px] lg:w-[130px] xl:right-10 xl:h-[150px] xl:w-[150px]"
          />

          <h3 className="relative z-10 mx-auto max-w-[900px] text-balance text-[1.375rem] font-bold leading-[1.08] text-[#0f1f56] sm:text-2xl sm:leading-[1.06] md:text-3xl lg:text-4xl lg:leading-[1.05]">
            Trusted by, Businesses, and Property Managers Across NYC
          </h3>
          <p className="relative z-10 mx-auto mt-4 max-w-[980px] text-[15px] leading-[1.5] text-[#1f2d42] sm:mt-5 sm:text-[16px] md:mt-5 md:text-[17px] lg:mt-5 lg:text-[18px]">
            We understand that every client has unique needs. That is why we tailor our approach
            to fit your property type, budget, and timeline - delivering the same level of
            precision and professionalism on every job site.
          </p>
        </div>
      </div>
    </section>
  );
}
