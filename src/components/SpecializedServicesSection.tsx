import Image from "next/image";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

type ServiceItem = {
  title: string;
  description: string;
  image: string;
  icon: string;
};

const services: ServiceItem[] = [
  {
    title: "Commercial Water Systems",
    description:
      "Installation and repair of water mains and distribution lines to ensure consistent pressure and clean water throughout your property.",
    image: "/home/grid1.png",
    icon: "/home/gridicon1.png",
  },
  {
    title: "Copper Piping & Repiping",
    description:
      "Expert soldering, fitting, and full repiping using high-quality copper for durability and corrosion resistance in NYC.",
    image: "/home/grid2.png",
    icon: "/home/gridicon2.png",
  },
  {
    title: "Sanitary & Waste Lines",
    description:
      "Complete solutions for sanitary mains, fixture drains, and waste removal with proper slope and code-compliant installation.",
    image: "/home/grid3.png",
    icon: "/home/gridicon3.png",
  },
  {
    title: "Vent Systems",
    description:
      "Design and installation of vent piping that protects trap seals and prevents sewer gases from entering your building.",
    image: "/home/grid4.png",
    icon: "/home/gridicon4.png",
  },
  {
    title: "Gas Piping",
    description:
      "Licensed gas work for stoves, boilers, water heaters, and commercial equipment that is leak-free and regulation compliant.",
    image: "/home/grid5.png",
    icon: "/home/gridicon5.png",
  },
  {
    title: "Heating Systems",
    description:
      "Unique heating expertise to keep your property warm and efficient, including boiler installs, radiator repairs, and hydronic systems.",
    image: "/home/grid6.png",
    icon: "/home/gridicon6.png",
  },
  {
    title: "Rough-Ins & New Construction",
    description:
      "Precision rough-in plumbing for renovations and new builds, ensuring every line is perfectly positioned before walls go up.",
    image: "/home/grid7.png",
    icon: "/home/gridicon7.png",
  },
  {
    title: "Repairs & Emergency Service",
    description:
      "Prompt, reliable repairs for leaks, clogs, and plumbing failures to minimize disruption to your home or business.",
    image: "/home/grid8.png",
    icon: "/home/gridicon8.png",
  },
];

function ServiceCard({ item }: { item: ServiceItem }) {
  return (
    <article className="service-card group mx-auto flex w-full max-w-[420px] flex-col items-center rounded-[14px] px-2 pb-4 text-center text-[#1f2d42] sm:rounded-[16px] sm:px-3">
      <div className="relative w-full min-w-0">
        <div className="relative h-[200px] w-full overflow-hidden rounded-[8px] sm:h-[240px] sm:rounded-[10px] md:h-[260px] lg:h-[280px]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 50vw, 420px"
            className="object-cover"
          />
        </div>
        <div className="absolute left-1/2 top-full flex -translate-x-1/2 -translate-y-1/2 items-center justify-center group-hover:[animation:var(--animate-icon-spin)]">
          <img
            src={item.icon}
            alt=""
            width={140}
            height={140}
            aria-hidden
            className="relative z-10 h-[88px] w-[88px] object-contain sm:h-[104px] sm:w-[104px] md:h-[120px] md:w-[120px] lg:h-[140px] lg:w-[140px]"
          />
        </div>
      </div>

      <h3 className="mt-12 text-xl font-bold leading-[1.2] text-[#0f1f56] sm:mt-14 sm:text-2xl md:mt-16 md:text-[1.625rem] lg:mt-20 lg:text-3xl">
        {item.title}
      </h3>
      <p className="mt-3 text-[15px] leading-[1.45] sm:mt-4 sm:text-[16px] sm:leading-[1.48] lg:mt-4 lg:text-[18px] lg:leading-[1.5]">
        {item.description}
      </p>
    </article>
  );
}

export default function SpecializedServicesSection() {
  return (
    <section className={`${openSans.className} relative isolate bg-[#E5F3FC] pb-16 pt-16 sm:pb-20 sm:pt-20 md:pb-24 md:pt-24 lg:pb-28 lg:pt-28`}>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[72px] rotate-180 sm:h-[90px] lg:h-[110px]">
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

      <div className="mx-auto min-w-0 px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
        <div className="mx-auto max-w-[1100px] text-center text-[#0f1f56]">
          <h2 className="text-balance text-[1.625rem] font-bold leading-[1.12] sm:text-3xl sm:leading-[1.1] md:text-4xl lg:text-[52px] lg:leading-[1.1]">
            Specialized Interior Plumbing & Heating
          </h2>
          <p className="mt-2 text-[15px] font-semibold sm:mt-3 sm:text-[16px] md:text-[17px] lg:text-[18px]">
            Available In Most Areas of NYC
          </p>
          <p className="mx-auto mt-2 max-w-[980px] text-[15px] leading-[1.45] text-[#1f2d42] sm:mt-3 sm:text-[16px] sm:leading-[1.43] md:text-[17px] lg:mt-3 lg:text-[18px] lg:leading-[1.45]">
            We specialize in unique areas of plumbing and heating that are often unavailable
            elsewhere in Brooklyn and throughout New York City. Our licensed plumbers have the
            expertise to handle every aspect of your interior system.
          </p>
        </div>

        <div className="mt-10 grid min-w-0 grid-cols-1 gap-x-6 gap-y-10 sm:mt-12 sm:gap-x-8 sm:gap-y-12 md:mt-14 md:grid-cols-2 md:gap-x-8 md:gap-y-14 lg:mt-14 xl:grid-cols-3">
          {services.map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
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
