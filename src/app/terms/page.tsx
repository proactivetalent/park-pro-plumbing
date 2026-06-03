import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const pageContainerClass =
  "mx-auto min-w-0 w-full px-4 sm:px-6 lg:w-[980px] xl:w-[1140px] 2xl:w-[1330px] 3xl:w-[1664px]";

const heroHeadingClass =
  "text-balance text-[1.375rem] font-bold leading-[1.15] text-black sm:text-[1.75rem] md:text-[2.25rem] lg:text-[3rem] xl:text-[3.5rem]";

const sectionHeadingClass =
  "text-balance text-[1.25rem] font-bold leading-snug text-[#001534] sm:text-[1.375rem] md:text-2xl lg:text-[2.125rem]";

const bodyTextClass =
  "text-[15px] leading-[1.6] text-[#111827] sm:text-[16px] sm:leading-[1.65] md:text-[17px] md:leading-[1.7]";

const listClass = `${bodyTextClass} list-disc space-y-2.5 pl-4 marker:text-[#111827] sm:space-y-2 sm:pl-5`;

const gridClass =
  "grid min-w-0 grid-cols-1 gap-10 sm:gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:gap-x-14 lg:gap-y-14 xl:gap-x-16 xl:gap-y-16";

const ctaBtnClass =
  "inline-flex w-full min-w-0 items-center justify-center rounded-[8px] bg-[#f4b317] px-5 py-3 text-[14px] font-bold text-white shadow-[0_6px_12px_rgba(244,179,23,0.35)] transition hover:bg-[#e2a100] sm:w-auto sm:px-7 sm:text-[15px]";

export const metadata: Metadata = {
  title: "Terms of Service | Park Pro Plumbing",
  description:
    "Terms of Service for Park Pro Plumbing LLC — the legally binding terms governing use of our website and plumbing services in New York, NY.",
};

export default function TermsPage() {
  return (
    <main className={`${openSans.className} flex-1 overflow-x-clip bg-white`}>
      <div
        className={`${pageContainerClass} pb-10 pt-28 text-center sm:pb-12 sm:pt-32 md:pb-14 md:pt-36 lg:pt-44`}
      >
        <h1 className={heroHeadingClass}>
          <span className="block">Park Pro Plumbing LLC</span>
          <span className="block">Terms of Service</span>
        </h1>

        <p
          className={`${bodyTextClass} mx-auto mt-6 max-w-[min(100%,1000px)] text-pretty text-[#1f2937] sm:mt-8 md:mt-10 lg:text-[18px]`}
        >
          These Terms of Service (Terms) govern your engagement with Park Pro Plumbing LLC
          (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), a licensed plumbing
          contracting firm operating from New York, NY, USA. By accessing our website or utilizing our
          services, you expressly agree to be bound by these legally binding terms.
        </p>
      </div>

      <section
        className={`${pageContainerClass} py-10 text-center sm:py-12 md:py-14 lg:py-16`}
      >
        <h2 className={sectionHeadingClass}>Acceptance of Terms</h2>
        <p
          className={`${bodyTextClass} mx-auto mt-5 max-w-[min(100%,1000px)] text-pretty text-[#333333] sm:mt-6 md:mt-8 lg:text-[18px]`}
        >
          By accessing our website or engaging our plumbing services, you agree to be bound by these
          Terms of Service. If you do not accept these terms, immediately discontinue use of our
          services and website.
        </p>
      </section>

      <section className={`${pageContainerClass} pb-10 pt-2 text-left sm:pb-12 sm:pt-4 md:pb-14 md:pt-6`}>
        <div className={gridClass}>
          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Services Overview</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              We provide licensed plumbing and piping services to commercial clients throughout New
              York City and surrounding areas, including but not limited to:
            </p>
            <ul className={`${listClass} mt-4 sm:mt-5`}>
              <li>New construction plumbing installations</li>
              <li>Renovation and remodel plumbing</li>
              <li>Water heater installation and repair</li>
              <li>Gas piping and gas line installation</li>
              <li>Drain cleaning and sewer repair</li>
              <li>Backflow prevention and testing</li>
              <li>Boiler and mechanical system piping</li>
              <li>Emergency plumbing services</li>
              <li>Leak detection and repair</li>
              <li>Fixture installation and replacement</li>
            </ul>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              Service scope, pricing, and availability are subject to change. All work complies with
              applicable NYC Building Codes, Department of Buildings (DOB) regulations, and industry
              standards including ASME and NFPA requirements where applicable.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Website Use Conditions</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>You agree to:</p>
            <ul className={`${listClass} mt-4 sm:mt-5`}>
              <li>Use this site solely for legitimate service inquiries and information gathering</li>
              <li>
                Refrain from reverse engineering, scraping, data mining, or disrupting site
                functionality
              </li>
              <li>
                Respect our intellectual property rights (all content © Park Pro Plumbing LLC 2025)
              </li>
              <li>Not use site content for unauthorized commercial purposes</li>
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Estimates &amp; Pricing Structure</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              <span className="font-bold text-[#001534]">Preliminary Estimates:</span> Initial
              budgetary estimates are non-binding and valid for 30 days from issue date.
            </p>
            <p className={`${bodyTextClass} mt-4`}>
              <span className="font-bold text-[#001534]">Final Pricing:</span> Determined after
              thorough site evaluation and plan review, and may vary due to:
            </p>
            <ul className={`${listClass} mt-3`}>
              <li>
                Unforeseen site conditions discovered during work (e.g., corroded pipes, hidden
                leaks, outdated materials)
              </li>
              <li>Code compliance or Department of Buildings requirements</li>
              <li>Changes in material costs or availability</li>
              <li>Client-requested modifications to scope or specifications</li>
              <li>
                Hidden conditions behind walls, floors, or ceilings not visible during initial
                inspection.
              </li>
            </ul>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              <span className="font-bold text-[#001534]">Change Orders:</span> Any modification to the
              agreed-upon scope, schedule, or budget requires a written Change Order signed by both
              parties before work proceeds.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Scheduling &amp; Site Access Policy</h2>
            <p className={`${bodyTextClass} mt-4 break-words sm:mt-5`}>
              <span className="font-bold text-[#001534]">Scheduling:</span> Consultations and site
              visits are available via our website contact form, email at{" "}
              <a
                href="mailto:info@parkproplumbing.com"
                className="font-medium text-[#001534] underline-offset-2 hover:underline"
              >
                info@parkproplumbing.com
              </a>
              , or phone during business hours (Monday–Friday, 8:00 AM–6:00 PM ET). Emergency services
              are available 24/7.
            </p>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              <span className="font-bold text-[#001534]">Site Access:</span> You agree to provide our
              licensed plumbers and technicians reasonable access to the work area, including access
              to water shut-off valves, gas meters, and mechanical rooms as required to perform the
              agreed-upon services.
            </p>
          </div>
        </div>
      </section>

      <section
        className={`${pageContainerClass} pb-10 pt-6 text-left sm:pb-12 sm:pt-8 md:pb-16 md:pt-10 lg:pb-20`}
      >
        <div className="min-w-0">
          <h2 className={sectionHeadingClass}>Third-Party Resources</h2>
          <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
            References to architects, engineers, product suppliers, material manufacturers, or other
            service providers are for informational purposes only. We do not endorse or control
            third-party services unless expressly engaged as part of our project management scope.
            Any warranties on fixtures or materials are provided by the respective manufacturers.
          </p>
        </div>

        <div className={`${gridClass} mt-10 sm:mt-12 md:mt-14 lg:mt-16`}>
          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Permits &amp; Inspections</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              When required by New York City regulations, we will assist in obtaining the necessary
              plumbing permits from the Department of Buildings (DOB). You acknowledge that:
            </p>
            <ul className={`${listClass} mt-4 sm:mt-5`}>
              <li>Permitting fees are separate from service estimates unless explicitly included</li>
              <li>Delays in permit issuance by city agencies may affect project timelines</li>
              <li>All work will be scheduled for inspection as required by code</li>
              <li>
                You are responsible for ensuring any third-party work affecting plumbing systems
                (e.g., structural renovations) is coordinated appropriately
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Governing Law &amp; Dispute Resolution</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              These Terms are governed by the laws of the State of New York. Any disputes shall first
              be addressed through good-faith negotiation. If unresolved, disputes shall be submitted
              to binding arbitration in New York County, NY, in accordance with the American
              Arbitration Association&apos;s Construction Industry Rules.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Policy Updates</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              We reserve the right to modify these Terms. Continued use of our services or website
              after 30 days of posting revised Terms constitutes acceptance. Material changes
              affecting active clients will be communicated directly.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Limitation of Liability</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              To the fullest extent permitted by law, Park Pro Plumbing LLC shall not be liable for
              indirect, incidental, or consequential damages arising from the performance or
              non-performance of services. Our total liability shall not exceed the total fees paid for
              the specific services giving rise to the claim.
            </p>
          </div>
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
      </section>
    </main>
  );
}
