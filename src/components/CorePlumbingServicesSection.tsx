import Image from "next/image";
import { Open_Sans } from "next/font/google";
import type { CorePlumbingServiceRow } from "@/data/corePlumbingServices";
import { corePlumbingServices } from "@/data/corePlumbingServices";
import { HeatingServiceRow, heatingServices } from "@/data/heatingServices";
import { ConstructionServiceRow, constructionServices } from "@/data/constructionServices";
import { repairServices, type RepairServiceRow } from "@/data/repairServices";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

function ServiceRow({
  row,
}: {
  row: CorePlumbingServiceRow | HeatingServiceRow | ConstructionServiceRow | RepairServiceRow;
}) {
  return (
    <article className="group grid min-w-0 gap-6 border-b border-slate-200/80 py-8 first:pt-0 last:border-b-0 last:pb-0 sm:gap-7 sm:py-10 md:gap-8 md:py-12 lg:grid-cols-[minmax(0,288px)_minmax(0,1fr)_minmax(0,300px)] lg:items-center lg:gap-10 lg:py-14 xl:grid-cols-[minmax(0,288px)_minmax(0,1fr)_minmax(0,320px)]">
      <div className="relative mx-auto shrink-0 pl-7 sm:pl-9 lg:mx-0 lg:pl-12">
        <div className="relative mx-auto w-full max-w-[200px] sm:max-w-[218px] lg:mx-0 lg:w-[228px] lg:max-w-none">
          <div className="relative aspect-[228/268] w-full overflow-hidden rounded-xl bg-slate-200 shadow-sm sm:rounded-2xl">
            <Image
              src={row.imageSrc}
              alt={row.imageAlt}
              fill
              sizes="(max-width: 640px) 200px, (max-width: 1023px) 220px, 228px"
              className="object-cover"
            />
          </div>
          <div className="absolute left-0 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center group-hover:[animation:var(--animate-icon-spin)]">
            <img
              src={row.iconSrc}
              alt={row.iconAlt}
              className="relative z-10 h-[88px] w-[88px] object-contain sm:h-[100px] sm:w-[100px] md:h-[110px] md:w-[110px] lg:h-[159px] lg:w-[159px]"
            />
          </div>
        </div>
      </div>

      <div className="min-w-0 text-[#0f1f56] lg:pt-2">
        <h3 className="text-balance text-[1.25rem] font-bold leading-snug sm:text-xl md:text-2xl lg:text-[30px]">
          {row.title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-neutral-900 sm:mt-4 sm:text-[16px] md:text-[17px] lg:mt-4 lg:text-[18px]">
          {row.description}
        </p>
      </div>

      <div className="min-w-0 border-t border-slate-300 pt-6 text-neutral-900 sm:pt-7 md:pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-2">
        <p className="text-[14px] font-bold text-[#0f1f56] sm:text-[15px] md:text-[16px]">{row.listTitle}</p>
        <ul className="mt-3 list-disc pl-4 text-[14px] leading-relaxed sm:mt-4 sm:pl-5 sm:text-[15px] md:text-[16px]">
          {row.listItems.map((item, index) => (
            <li key={`${row.id}-${index}`} className="marker:text-[#0f1f56]">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ServiceBlock({
  title,
  rows,
}: {
  title: string;
  rows: readonly (CorePlumbingServiceRow | HeatingServiceRow | ConstructionServiceRow | RepairServiceRow)[];
}) {
  return (
    <div>
      <h2 className="text-center text-balance text-[1.5rem] font-bold text-[#0f1f56] sm:text-[1.75rem] md:text-[2.125rem] lg:text-[44px]">
        {title}
      </h2>
      <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-14">
        {rows.map((row) => (
          <ServiceRow key={row.id} row={row} />
        ))}
      </div>
    </div>
  );
}

export default function CorePlumbingServicesSection() {
  return (
    <section
      className={`${openSans.className} relative isolate bg-[#E5F3FC] pb-16 pt-24 sm:pb-20 sm:pt-28 md:pb-24 md:pt-32 lg:pb-[8.5rem] lg:pt-[8.5rem]`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[72px] rotate-180 sm:h-[90px] lg:h-[110px]">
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

      <div className="mx-auto min-w-0 space-y-12 px-4 sm:space-y-16 sm:px-6 md:space-y-20 lg:w-[980px] lg:space-y-20 xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <ServiceBlock title="Core Plumbing Services" rows={corePlumbingServices} />
        <ServiceBlock title="Heating Services" rows={heatingServices} />
        <ServiceBlock title="Construction & Renovation Services" rows={constructionServices} />
        <ServiceBlock title="Repair & Emergency Services" rows={repairServices} />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[72px] sm:h-[90px] lg:h-[110px]">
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
