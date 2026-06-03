import Image from "next/image";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Hero() {
  return (
    <section className={`${openSans.className} relative isolate min-w-0 bg-[#e8edf5]`}>
      {/* Below lg: frame is 2.25× 16:9 height (32/27 × 1.5); image covers. lg+: 16:9 + contain. */}
      <div className="relative mx-auto w-full min-w-0 max-w-[min(100%,calc(100svh*64/81))] bg-[#dfe7f2] max-lg:aspect-[64/81] lg:max-w-[min(100%,calc(100svh*16/9))] lg:aspect-video">
        <Image
          src="/home/hero.png"
          alt="Plumbing service hero"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center lg:object-contain"
        />
        <div className="pointer-events-none absolute inset-0" aria-hidden />

        <div className="absolute inset-0 z-10 mx-auto flex min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
          <div className="flex h-full min-w-0 max-w-[610px] flex-col justify-center pb-28 text-[#0f1f56] max-lg:justify-start max-lg:pt-44 max-lg:pb-32 sm:max-lg:pt-48 lg:pb-28">
            <h1 className="text-balance text-[1.625rem] font-bold leading-[1.12] sm:text-[2.125rem] sm:leading-[1.14] md:text-[2.5rem] lg:text-[48px] lg:leading-[1.15]">
              Superior Service at an Affordable Price - For Every NYC Property
            </h1>
            <p className="mt-4 max-w-[560px] text-[15px] leading-[1.4] text-[#1f2d52]/85 sm:mt-5 sm:text-[17px] sm:leading-[1.38] lg:mt-6 lg:text-[20px] lg:leading-[1.35]">
              Licensed interior plumbing specialists for commercial water, copper piping, sanitary
              systems, vent stacks, and gas lines. Proudly serving Brooklyn and all of New York
              City with expert workmanship and genuine care.
            </p>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[72px] sm:h-[90px] lg:h-[110px]">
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
