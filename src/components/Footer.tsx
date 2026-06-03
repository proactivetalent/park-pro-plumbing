"use client";

import Image from "next/image";
import { Open_Sans } from "next/font/google";
import { usePathname } from "next/navigation";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

function InfoCard({
  title,
  value,
  icon,
  valueHref,
}: {
  title: string;
  value: string;
  icon: string;
  valueHref?: string;
}) {
  const valueClassName =
    "mt-3 text-[16px] font-semibold leading-[1.35] text-[#1e2638]";

  return (
    <div className="group flex h-[240px] w-full max-w-[360px] flex-col items-center justify-center rounded-[8px] border border-[#8ca0bf] bg-[#f8f8f8] px-6 text-center shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
      <img
        src={icon}
        alt={title}
        className="mb-3 text-[30px] leading-none text-[#8ea5be] group-hover:[animation:var(--animate-icon-spring)]"
      />
      <p className="text-[12px] font-bold uppercase tracking-[1.2px] text-[#1e4c85]">{title}</p>
      {valueHref ? (
        <a href={valueHref} className={`${valueClassName} underline-offset-2 hover:underline`}>
          {value}
        </a>
      ) : (
        <p className={valueClassName}>{value}</p>
      )}
    </div>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  return (
    <footer className={`${openSans.className} mt-auto`}>
      {!isContactPage && (
        <section className="relative bg-white pb-24 pt-3">
          <div className="mx-auto px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
            <div className="relative z-20 flex flex-wrap items-center justify-center gap-5">
              <InfoCard
                title="OFFICES"
                value="123 Plumbers Way, Suite 500 Brooklyn, NY 11201"
                icon="/footer/location.png"
              />
              <InfoCard
                title="EMAIL"
                value="info@parkproplumbing.com"
                icon="/footer/email.png"
                valueHref="mailto:info@parkproplumbing.com"
              />
              <InfoCard
                title="EMERGENCY CALLS"
                value="(212) 555-1000"
                icon="/footer/call.png"
                valueHref="tel:+12125551000"
              />
            </div>
            <div className="absolute inset-x-6 bottom-[-95px] z-10 mx-auto h-[280px] lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
              <img src="/footer/map.png" alt="Map" className="h-[350px] w-full object-contain" />
            </div>
          </div>
        </section>
      )}

      <section
        className={`bg-[#0B183D] ${isContactPage ? "pt-12 sm:pt-14 md:pt-16" : "pt-[220px]"}`}
      >
        <div className="mx-auto grid gap-10 px-8 pb-16 text-white md:grid-cols-[1.3fr_0.8fr_0.9fr_1.4fr] lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]">
          <div className="relative h-[72px] w-[250px]">
            <Image
              src="/logo_footer.png"
              alt="Park Pro Plumbing"
              fill
              sizes="250px"
              className="object-contain object-left"
            />
          </div>

          <div className="flex flex-col gap-2 text-[16px] text-white/95">
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact us</a>
          </div>

          <div className="flex flex-col gap-2 text-[16px] text-white/95">
            <a href="/privacy-policy">Privacy policy</a>
            <a href="/terms">Terms & Condition</a>
            <a href="#">FAQ&apos;s</a>
          </div>

          <div className="flex flex-col gap-3 text-[16px] leading-[1.35] text-white/95">
            <div className="flex items-center gap-2">
              <img src="/footer/call1.png" alt="Call" className="h-6 w-6" />
              <p>(212) 555-1000</p>
            </div>
            <div className="flex items-center gap-2">
              <img src="/footer/email1.png" alt="Email" className="h-6 w-6" />
              <p>info@parkproplumbing.com</p>
            </div>
            <div className="flex items-center gap-2">
              <img src="/footer/location1.png" alt="Location" className="h-6 w-6" />
              <p>123 Plumbers Way, Suite 500 Brooklyn, NY 11201</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/20 bg-[#0B183D] py-5 text-center text-[18px] text-white/90">
        <p>&copy; 2026 parkproplumbing . All rights reserved</p>
      </section>
    </footer>
  );
}
