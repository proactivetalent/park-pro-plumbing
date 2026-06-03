import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function BusinessSection() {
  return (
    <section className={`${openSans.className} bg-[#ffffff] py-12 sm:py-16 lg:py-20`}>
      <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <div className="grid min-w-0 items-center gap-8 sm:gap-10 md:grid-cols-2 md:items-start md:gap-8 lg:grid-cols-[480px_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div className="relative mx-auto flex w-full justify-center overflow-visible py-6 sm:py-8 md:mx-0 md:justify-start lg:mx-auto lg:justify-center">
            <div className="group relative mx-auto h-[260px] w-full max-w-[280px] overflow-visible rounded-[20px] bg-[#F39A06] transition-colors duration-500 hover:bg-transparent sm:h-[300px] sm:max-w-[320px] sm:rounded-[24px] md:h-[360px] md:max-w-[min(100%,380px)] lg:h-[420px] lg:max-w-[420px] lg:rounded-[30px]">
              <img
                src="/home/home1.png"
                alt="Park Pro Plumbing commercial plumbing work"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[min(320px,calc(100vw-2.5rem))] w-[min(320px,calc(100vw-2.5rem))] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain transition-transform duration-500 ease-in-out sm:h-[380px] sm:w-[380px] md:h-[450px] md:w-[450px] lg:h-[520px] lg:w-[520px] group-hover:rotate-[13deg]"
              />
            </div>
          </div>

          <div className="min-w-0 max-w-[840px] text-[#1f2432] md:pt-1 lg:pt-0">
            <h2 className="text-balance text-[1.75rem] font-bold leading-[1.12] text-[#0f1f56] sm:text-[2.125rem] sm:leading-[1.1] md:text-[2.25rem] lg:text-[54px]">
              Your Business Deserves More Than Just Any Plumber
            </h2>

            <p className="mt-5 text-[16px] leading-[1.45] sm:mt-6 sm:text-[17px] lg:mt-7 lg:text-[18px]">
              When it comes to your property, hiring the wrong plumber can wreak havoc on your
              existing infrastructure. A poorly executed repair can lead to even greater damage,
              costly violations, and unnecessary stress. That is why choosing a highly trained
              professional matters.
            </p>

            <p className="mt-5 text-[16px] leading-[1.45] sm:mt-6 sm:text-[17px] lg:mt-7 lg:text-[18px]">
              At Park Pro Plumbing, we exist for the customer. We bring together superior service,
              affordable pricing, and a genuine passion for the trade. When we are working for a
              commercial business, we approach every job with respect, courtesy, and an unwavering
              commitment to quality. No project is too simple or too complex - we are here to
              create lasting, satisfactory results you can trust.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
