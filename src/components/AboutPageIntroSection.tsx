import { Open_Sans } from "next/font/google";
import { aboutPageIntroBlocks } from "@/data/aboutPageIntro";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

/**
 * Centered story blocks for `/about`, placed directly under `AboutPageHero`.
 * Copy lives in `src/data/aboutPageIntro.ts`.
 */
export default function AboutPageIntroSection() {
  return (
    <section className={`${openSans.className} bg-white py-16 md:py-24`}>
      <div className="mx-auto max-w-[1664px] px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        {aboutPageIntroBlocks.map((block, blockIndex) => (
          <div key={block.title} className={blockIndex > 0 ? "mt-16 md:mt-24" : ""}>
            <h2 className="text-center text-[28px] font-bold leading-snug text-[#0f1f56] md:text-[36px] lg:text-[40px]">
              {block.title}
            </h2>
            <div className="mt-8 space-y-6 md:mt-10 md:space-y-7">
              {block.paragraphs.map((paragraph, i) => (
                <p
                  key={`${block.title}-${i}`}
                  className="text-center text-[17px] leading-relaxed text-neutral-900 md:text-[18px] md:leading-[1.65]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
