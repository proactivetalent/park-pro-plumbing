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

const subheadingClass =
  "text-balance text-[15px] font-bold text-[#001534] sm:text-[16px] md:text-[17px]";

const bodyTextClass =
  "text-[15px] leading-[1.6] text-[#111827] sm:text-[16px] sm:leading-[1.65] md:text-[17px] md:leading-[1.7]";

const listClass = `${bodyTextClass} list-disc space-y-2.5 pl-4 marker:text-[#111827] sm:space-y-2 sm:pl-5`;

const gridClass =
  "grid min-w-0 grid-cols-1 gap-10 sm:gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:gap-x-14 lg:gap-y-14 xl:gap-x-16 xl:gap-y-16";

const ctaBtnClass =
  "inline-flex w-full min-w-0 items-center justify-center rounded-[8px] bg-[#f4b317] px-5 py-3 text-[14px] font-bold text-white shadow-[0_6px_12px_rgba(244,179,23,0.35)] transition hover:bg-[#e2a100] sm:w-auto sm:px-7 sm:text-[15px]";

export const metadata: Metadata = {
  title: "Privacy Policy | Park Pro Plumbing",
  description:
    "Privacy Policy for Park Pro Plumbing LLC — how we collect, use, and protect your personal information in New York, NY.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className={`${openSans.className} flex-1 overflow-x-clip bg-white`}>
      <div
        className={`${pageContainerClass} pb-10 pt-28 text-center sm:pb-12 sm:pt-32 md:pb-14 md:pt-36 lg:pt-44`}
      >
        <h1 className={heroHeadingClass}>
          <span className="block">Park Pro Plumbing LLC</span>
          <span className="block">Privacy Policy</span>
        </h1>

        <p
          className={`${bodyTextClass} mx-auto mt-6 max-w-[min(100%,1000px)] text-pretty text-[#1f2937] sm:mt-8 md:mt-10 lg:text-[18px]`}
        >
          This Privacy Policy is issued by Park Pro Plumbing LLC (&quot;we,&quot; &quot;us,&quot; or
          &quot;our&quot;), a licensed plumbing contracting firm operating in New York, NY, USA. This
          document outlines our practices regarding the collection, use, and protection of your
          personal information when you engage with our services, website, or communications.
        </p>
      </div>

      <section
        className={`${pageContainerClass} py-10 text-center sm:py-12 md:py-14 lg:py-16`}
      >
        <h2 className={sectionHeadingClass}>Introduction</h2>
        <p
          className={`${bodyTextClass} mx-auto mt-5 max-w-[min(100%,1000px)] text-pretty text-[#333333] sm:mt-6 md:mt-8 lg:text-[18px]`}
        >
          Park Pro Plumbing respects your privacy and is committed to protecting your personal
          information. This Privacy Policy explains how we collect, use, disclose, and safeguard your
          data when you visit our website, contact us for services, or become a client. By using our
          services or website, you consent to the practices described herein.
        </p>
      </section>

      <section className={`${pageContainerClass} pb-10 pt-2 text-left sm:pb-12 sm:pt-4 md:pb-14 md:pt-6`}>
        <h2 className={sectionHeadingClass}>Information We Collect</h2>
        <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
          We collect information that identifies, relates to, or could reasonably be linked to you.
        </p>

        <div className={`${gridClass} mt-8 sm:mt-10`}>
          <div className="min-w-0">
            <h3 className={subheadingClass}>Personal Information:</h3>
            <ul className={`${listClass} mt-4 space-y-4 sm:mt-5`}>
              <li>
                <span className="font-bold text-[#001534]">Identifiers</span>
                <br />
                Name, email address, phone number, property address.
              </li>
              <li>
                <span className="font-bold text-[#001534]">Project Details</span>
                <br />
                Scope of plumbing work, site plans, specifications, photos or videos of existing
                plumbing systems (if provided for consultations, estimates, or proposals)
              </li>
              <li>
                <span className="font-bold text-[#001534]">Financial Information:</span>
                <br />
                Billing address and transaction history (processed securely via third-party payment
                gateways).
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className={subheadingClass}>Sources of Information:</h3>
            <ul className={`${listClass} mt-4 sm:mt-5`}>
              <li>Contact forms, service inquiry submissions, and newsletter sign-ups on our website.</li>
              <li>Signed service agreements, estimates, proposals, or change orders.</li>
              <li>Phone, email, or in-person consultations.</li>
              <li>Project management and communication platforms used during active projects.</li>
            </ul>

            <h3 className={`${subheadingClass} mt-8 sm:mt-10`}>Usage Data:</h3>
            <ul className={`${listClass} mt-4 sm:mt-5`}>
              <li>
                IP address, browser type, device information, pages visited, and interaction patterns
                collected via cookies and similar technologies (see Section 4).
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className={`${pageContainerClass} pb-10 pt-2 text-left sm:pb-12 sm:pt-4 md:pb-14 md:pt-6`}>
        <h2 className={sectionHeadingClass}>How We Use Your Information</h2>
        <p className={`${bodyTextClass} mt-4 sm:mt-5`}>Your information is used to:</p>
        <ul className={`${listClass} mt-4 sm:mt-5`}>
          <li>Provide plumbing services, project consultations, and detailed estimates.</li>
          <li>Schedule inspections, manage subcontractors, and coordinate project timelines.</li>
          <li>Process payments and maintain project records for warranty and service purposes.</li>
          <li>Improve website functionality, user experience, and content relevance.</li>
          <li>
            Communicate project updates, safety notices, or company news (with your consent where
            required).
          </li>
          <li>
            Comply with New York City and State building codes, regulations, and legal obligations.
          </li>
        </ul>
        <p className={`${bodyTextClass} mt-6 sm:mt-8`}>
          We do not sell, trade, or rent your personal information to third parties for marketing
          purposes.
        </p>
      </section>

      <section
        className={`${pageContainerClass} pb-10 pt-6 text-left sm:pb-12 sm:pt-8 md:pb-16 md:pt-10 lg:pb-20`}
      >
        <div className={gridClass}>
          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Third-Party Services</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              We engage trusted third-party providers to support our operations:
            </p>
            <ul className={`${listClass} mt-4 space-y-3 sm:mt-5`}>
              <li>
                <span className="font-bold text-[#001534]">Payment Processing:</span> Secure
                transaction services (e.g., Stripe, bank transfers).
              </li>
              <li>
                <span className="font-bold text-[#001534]">Analytics:</span> Tools like Google
                Analytics to understand website usage.
              </li>
              <li>
                <span className="font-bold text-[#001534]">Project Management:</span> Software for
                scheduling, client communication, and documentation.
              </li>
              <li>
                <span className="font-bold text-[#001534]">Cloud Storage:</span> Secure platforms for
                project plans, contracts, and photos.
              </li>
            </ul>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              These providers access data only to perform tasks on our behalf under strict
              confidentiality and data processing agreements.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Cookies and Tracking Technologies</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              We use cookies and similar tracking technologies to:
            </p>
            <ul className={`${listClass} mt-4 sm:mt-5`}>
              <li>Analyze website traffic and popular service pages.</li>
              <li>Remember user preferences (e.g., location for service area verification).</li>
              <li>Enhance site security, performance, and functionality.</li>
            </ul>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              You may disable cookies through your browser settings, but please note that some
              features of our website may not function properly as a result.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Data Security</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              We implement reasonable and industry-standard measures—including encryption, access
              controls, and secure servers—to protect your personal information against unauthorized
              access, alteration, or disclosure. Please note that no method of digital transmission
              or storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Data Retention</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              We retain personal information only as long as necessary to:
            </p>
            <ul className={`${listClass} mt-4 sm:mt-5`}>
              <li>
                Fulfill the purposes for which it was collected, including ongoing projects and
                warranty periods.
              </li>
              <li>
                Comply with legal obligations (e.g., NYC building code records, tax, insurance, or
                liability requirements).
              </li>
              <li>Resolve disputes and enforce our agreements.</li>
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Policy Updates</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              We may update this Privacy Policy from time to time to reflect changes in our practices,
              technology, legal requirements, or services. The updated version will be posted on this
              page with a revised &quot;Last Updated&quot; date. Material changes will be communicated
              via email or a prominent notice on our website.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className={sectionHeadingClass}>Your Privacy Rights</h2>
            <p className={`${bodyTextClass} mt-4 sm:mt-5`}>
              As a resident of New York or other applicable jurisdictions, you may have the right to:
            </p>
            <ul className={`${listClass} mt-4 sm:mt-5`}>
              <li>Request access to or correction of your personal data.</li>
              <li>
                Request deletion of your personal information, subject to legal or contractual
                retention requirements.
              </li>
              <li>
                Opt out of marketing communications by using the &quot;unsubscribe&quot; link in emails
                or contacting us directly.
              </li>
              <li>Object to or restrict certain data processing activities.</li>
            </ul>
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
