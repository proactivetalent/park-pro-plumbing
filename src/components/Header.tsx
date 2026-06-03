"use client";

import Image from "next/image";
import Link from "next/link";
import { Open_Sans } from "next/font/google";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { mainNavLinks } from "@/data/mainNavLinks";
import NavLinks from "./NavLinks";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const mobileCtaClass = `${openSans.className} inline-flex w-full max-w-sm items-center justify-center rounded-[8px] bg-[#0B183D] px-6 py-3.5 text-[16px] font-semibold text-white shadow-[0_6px_14px_rgba(13,36,95,0.35)] transition hover:bg-[#0b1f54]`;

export default function Header() {
  const pathname = usePathname();
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const isInnerPageHero =
    pathname === "/services" ||
    pathname === "/about" ||
    pathname.startsWith("/about/") ||
    pathname === "/contact";
  const isLegalPage = pathname === "/privacy-policy" || pathname === "/terms";
  const navOnPhoto = isInnerPageHero && !isSticky;
  const isHome = pathname === "/";
  const logoSrc = isHome || isSticky || isLegalPage ? "/logo.png" : "/logo-white.png";
  const hamburgerLineClass = navOnPhoto ? "bg-white" : "bg-slate-800";
  const useSolidLightNav = isLegalPage && !isSticky;

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => { setIsSticky(window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  useEffect(() => { closeMenu(); }, [pathname, closeMenu]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") closeMenu(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen, closeMenu]);

  /* ─── Redesigned Mobile Overlay ─── */
  const mobileOverlay = (
    <div
      id="mobile-nav-overlay"
      role="dialog"
      aria-modal="true"
      aria-hidden={!isMenuOpen}
      className={`fixed inset-0 z-40 flex flex-col overflow-hidden transition-transform duration-[400ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isMenuOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
      }`}
      style={{
        background: "linear-gradient(135deg, #0a1530 0%, #0B183D 50%, #0d1e4a 100%)",
      }}
    >
      {/* Decorative background arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, #E8821A 0%, transparent 70%)",
        }}
      />
      {/* Subtle grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Bottom-left decorative circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[300px] w-[300px] rounded-full opacity-[0.05]"
        style={{ background: "#E8821A" }}
      />

      {/* ── Header row ── */}
      <div className="relative flex items-center justify-between px-6 pb-5 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-8">
        <Link
          href="/"
          className="relative block h-[48px] w-[180px] shrink-0"
          onClick={closeMenu}
        >
          <Image
            src="/logo-white.png"
            alt="Park Pro Plumbing"
            fill
            sizes="180px"
            className="object-contain object-left"
          />
        </Link>

        <button
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
          className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M1 1l12 12M13 1L1 13"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Thin divider */}
      <div
        className={`mx-6 h-px sm:mx-8 transition-opacity duration-500 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}
        style={{ background: "linear-gradient(90deg, rgba(232,130,26,0.6) 0%, rgba(255,255,255,0.08) 100%)" }}
      />

      {/* ── Nav links ── */}
      <nav className="relative flex flex-1 flex-col justify-center px-6 sm:px-8" aria-label="Main navigation">
        <ul className="flex flex-col gap-1">
          {mainNavLinks.map((link, i) => (
            <li
              key={link.label}
              className="transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]"
              style={{
                transitionDelay: isMenuOpen ? `${80 + i * 70}ms` : "0ms",
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? "translateX(0)" : "translateX(32px)",
              }}
            >
              <Link
                href={link.href}
                onClick={closeMenu}
                className="group flex items-center gap-4 py-4 pr-4"
              >
                {/* Index number */}
                <span
                  className="font-mono text-[11px] font-semibold tracking-[0.15em] text-[#E8821A] transition-all duration-200 group-hover:text-[#f59b3a]"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Link text */}
                <span
                  className={`${openSans.className} relative text-[2.1rem] font-bold leading-none tracking-tight text-white/90 transition-all duration-200 group-hover:text-white`}
                >
                  {link.label}
                  {/* Underline accent on hover */}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-[#E8821A] transition-all duration-300 group-hover:w-full" />
                </span>

                {/* Arrow icon */}
                <svg
                  className="ml-auto h-4 w-4 text-white/20 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#E8821A]"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              {/* Row separator */}
              {i < mainNavLinks.length - 1 && (
                <div className="ml-10 h-px bg-white/[0.06]" />
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* ── Footer CTA ── */}
      <div
        className="relative px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-4 sm:px-8"
        style={{
          transitionDelay: isMenuOpen ? "350ms" : "0ms",
          opacity: isMenuOpen ? 1 : 0,
          transform: isMenuOpen ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 500ms ease, transform 500ms ease",
        }}
      >
        {/* Thin divider above CTA */}
        <div className="mb-5 h-px bg-white/[0.08]" />

        <a
          href="/contact"
          onClick={closeMenu}
          className={`${openSans.className} group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-[10px] px-6 py-4 text-[15px] font-semibold text-white transition-all duration-300`}
          style={{
            background: "linear-gradient(135deg, #E8821A 0%, #d4700f 100%)",
            boxShadow: "0 8px 24px rgba(232, 130, 26, 0.35)",
          }}
        >
          {/* Shine effect */}
          <span
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-white/10 transition-transform duration-500 group-hover:translate-x-full"
          />
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2 4a1 1 0 011-1h10a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V4z"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <path d="M2 4l6 5 6-5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
          Contact Us
        </a>

        <p className="mt-3 text-center text-[12px] text-white/30 tracking-wide">
          Available 24/7 for emergencies
        </p>
      </div>
    </div>
  );

  return (
    <>
      <header
        className={`${
          isSticky
            ? "fixed inset-x-0 top-0 z-30 bg-transparent py-3"
            : "fixed inset-x-0 top-0 z-30 pt-[20px] lg:absolute lg:pt-[50px]"
        } flex w-full max-w-full min-w-0 justify-center overflow-x-hidden px-3 transition-all duration-300 sm:px-4 lg:px-0 ${navOnPhoto ? "text-white" : "text-slate-900"}`}
      >
        <nav
          className={`box-border flex min-w-0 w-full max-w-full items-center gap-2 rounded-[10px] px-3 backdrop-blur-sm transition-all duration-300 sm:gap-3 sm:px-4 lg:w-[980px] lg:gap-4 lg:px-8 xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px] ${
            isSticky || useSolidLightNav
              ? "h-[96px] border border-slate-200/70 bg-white shadow-[0_4px_14px_rgba(0,0,0,0.08)]"
              : navOnPhoto
                ? "h-[114px] border border-white/50 bg-white/10"
                : "h-[114px] border border-white/45 bg-white/10"
          }`}
        >
          <Link
            href="/"
            className="relative h-[52px] min-h-[52px] min-w-0 flex-1 basis-0 max-w-[200px] overflow-hidden rounded-sm sm:h-[60px] sm:min-h-[60px] sm:max-w-[220px] lg:h-[60px] lg:w-[250px] lg:max-w-none lg:flex-none lg:basis-auto"
          >
            <Image
              src={logoSrc}
              alt="Park Pro Plumbing"
              fill
              sizes="(max-width: 1023px) 200px, 250px"
              className="object-left max-lg:object-contain lg:object-cover"
              priority
            />
          </Link>

          <div className="hidden flex-1 justify-center lg:flex">
            <NavLinks onDark={navOnPhoto} />
          </div>

          <a
            href="/contact"
            className={`${openSans.className} hidden shrink-0 rounded-[8px] px-6 py-3 text-[16px] font-semibold transition lg:inline-flex ${
              useSolidLightNav
                ? "bg-white text-[#1e293b] shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:bg-slate-50"
                : isSticky || (!navOnPhoto && !isLegalPage)
                  ? "bg-[#0B183D] text-white shadow-[0_6px_14px_rgba(13,36,95,0.35)] hover:bg-[#0b1f54]"
                  : "bg-white text-[#1e293b] shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:bg-white/90"
            }`}
          >
            Contact us
          </a>

          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((o) => !o)}
            className="relative z-10 ml-auto flex h-11 w-11 shrink-0 flex-col items-center justify-center lg:hidden"
          >
            <span
              className={`absolute h-0.5 w-6 rounded-full transition-all duration-300 ease-out ${hamburgerLineClass} ${
                isMenuOpen ? "translate-y-0 rotate-45" : "-translate-y-2 rotate-0"
              }`}
            />
            <span
              className={`absolute h-0.5 w-6 rounded-full transition-all duration-200 ease-out ${hamburgerLineClass} ${
                isMenuOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
              }`}
            />
            <span
              className={`absolute h-0.5 w-6 rounded-full transition-all duration-300 ease-out ${hamburgerLineClass} ${
                isMenuOpen ? "translate-y-0 -rotate-45" : "translate-y-2 rotate-0"
              }`}
            />
          </button>
        </nav>
      </header>

      {mounted ? createPortal(mobileOverlay, document.body) : null}
    </>
  );
}