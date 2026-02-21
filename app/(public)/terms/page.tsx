import { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Terms of Service | AetherGuard",
  description:
    "The legal agreement governing your use of AetherGuard — AI-powered call orchestration, order management, and compliance platform for pharmaceutical and regulated industries.",
  openGraph: {
    title: "Terms of Service | AetherGuard",
    description: "Enterprise-grade SaaS terms for regulated industries.",
  },
};

export default function TermsOfService() {
  return (
    <div
      className={`${inter.variable} ${playfair.variable} font-sans bg-white text-slate-900`}
    >
      <main className="max-w-4xl mx-auto px-8 pt-16 pb-24">
        {/* Hero */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 text-xs font-bold tracking-[0.2em] uppercase px-6 py-3 rounded-full mb-6">
            Last updated: February 8, 2026
          </div>

          <h1 className="font-serif text-6xl md:text-7xl leading-[1.05] tracking-tighter mb-6">
            Terms of Service
          </h1>

          <p className="text-xl text-slate-600 max-w-lg mx-auto">
            A binding agreement between you and AetherGuard Inc.
          </p>

          {/* Subtle document texture */}
          <div className="mt-12 flex justify-center opacity-60">
            <Image
              src="https://picsum.photos/id/201/140/140"
              alt="Legal document icon"
              width={140}
              height={140}
              className="rounded-2xl"
            />
          </div>
        </div>

        <div className="prose prose-slate prose-lg max-w-none leading-relaxed text-[17px]">
          <p className="text-slate-600">
            These Terms of Service (“Terms”) govern your access to and use of
            the AetherGuard platform, including all associated websites, APIs,
            mobile applications, and services (collectively, the “Service”)
            provided by AetherGuard Inc. (“AetherGuard”, “we”, “us”, or “our”).
          </p>

          <p className="text-slate-600">
            By accessing or using the Service, you agree to be bound by these
            Terms. If you are entering into these Terms on behalf of a company
            or other legal entity, you represent that you have the authority to
            bind that entity.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            1. The Service
          </h2>
          <p className="text-slate-600">
            AetherGuard provides an enterprise-grade, multi-tenant SaaS platform
            for AI-powered call orchestration, order management, regulatory
            compliance monitoring, and related services, primarily for
            pharmaceutical, biotechnology, and other regulated industries.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            2. Subscriptions and Billing
          </h2>
          <ul className="list-disc pl-6 space-y-3 text-slate-600">
            <li>
              Subscriptions are offered on a monthly or annual basis and
              auto-renew unless cancelled.
            </li>
            <li>
              Fees are billed in advance. All fees are non-refundable except as
              expressly provided.
            </li>
            <li>We may increase pricing upon 60 days’ written notice.</li>
            <li>
              Payment is processed securely via Stripe. We do not store full
              payment card information.
            </li>
          </ul>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            3. Your Responsibilities
          </h2>
          <p className="text-slate-600">You are solely responsible for:</p>
          <ul className="list-disc pl-6 space-y-3 text-slate-600">
            <li>
              Obtaining all required consents for call recordings and data
              processing
            </li>
            <li>
              Ensuring all use of the Service complies with applicable laws,
              including HIPAA, 21 CFR Part 11, GDPR, and local pharmaceutical
              regulations
            </li>
            <li>Maintaining the confidentiality of your account credentials</li>
            <li>
              Ensuring your users are properly trained on compliant use of the
              platform
            </li>
          </ul>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            4. Call Recordings and Compliance Obligations
          </h2>
          <p className="text-slate-600">
            You acknowledge that use of call recording features requires
            explicit consent from all parties where required by law. You are
            responsible for complying with all “do-not-call” registries, consent
            requirements, and state/federal recording laws.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            5. AI Features and Limitations
          </h2>
          <p className="text-slate-600">
            Our AI features are provided “as is” and are intended to assist, not
            replace, human judgment. You agree not to rely solely on AI outputs
            for regulated decisions (e.g., adverse event reporting, promotional
            compliance). We make no warranty that AI outputs are accurate,
            complete, or compliant.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            6. Data Ownership
          </h2>
          <p className="text-slate-600">
            You retain all right, title, and interest in and to your data
            (“Customer Data”). We process Customer Data solely to provide the
            Service and as otherwise permitted in our Privacy Policy and Data
            Processing Addendum.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            7. Intellectual Property
          </h2>
          <p className="text-slate-600">
            AetherGuard and its licensors retain all right, title, and interest
            in the Service, including all software, algorithms, models,
            documentation, and trademarks. You are granted a limited,
            non-exclusive, non-transferable license to use the Service during
            your subscription term.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            8. Confidentiality
          </h2>
          <p className="text-slate-600">
            Both parties agree to maintain the confidentiality of the other
            party’s non-public information disclosed in connection with the
            Service.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            9. Service Availability
          </h2>
          <p className="text-slate-600">
            We target 99.9% monthly uptime (excluding scheduled maintenance).
            Maintenance windows are typically scheduled between 02:00–06:00 UTC
            on Sundays and will be announced at least 48 hours in advance via
            the Service status page.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            10. Termination
          </h2>
          <p className="text-slate-600">
            Either party may terminate for material breach with 30 days’ notice
            if the breach is not cured. Upon termination, your access will be
            revoked and data will be deleted after the retention period defined
            in the Privacy Policy (unless required by law to retain).
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            11. Limitation of Liability
          </h2>
          <p className="text-slate-600">
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, AETHERGUARD’S TOTAL
            LIABILITY SHALL NOT EXCEED THE AMOUNT PAID BY YOU IN THE TWELVE
            MONTHS PRECEDING THE CLAIM. WE SHALL NOT BE LIABLE FOR ANY INDIRECT,
            INCIDENTAL, CONSEQUENTIAL, SPECIAL, OR PUNITIVE DAMAGES.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            12. Indemnification
          </h2>
          <p className="text-slate-600">
            You agree to indemnify, defend, and hold harmless AetherGuard from
            any claims arising from (i) your violation of applicable laws, (ii)
            your misuse of the Service, or (iii) any claim that your data
            infringes third-party rights.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            13. Force Majeure
          </h2>
          <p className="text-slate-600">
            Neither party shall be liable for delays or failures caused by
            events beyond reasonable control (e.g., acts of God, war,
            cyberattacks, regulatory actions).
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            14. Dispute Resolution
          </h2>
          <p className="text-slate-600">
            Any dispute shall be resolved through binding arbitration in
            Wilmington, Delaware under the rules of the American Arbitration
            Association. These Terms are governed by the laws of the State of
            Delaware, without regard to conflict of laws principles.
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            15. Changes to These Terms
          </h2>
          <p className="text-slate-600">
            We may update these Terms from time to time. Continued use of the
            Service after changes constitutes acceptance of the revised Terms.
          </p>

          <div className="mt-20 pt-12 border-t border-slate-100 text-center text-slate-400 text-sm">
            If you have any questions about these Terms, please contact us at{" "}
            <a
              href="mailto:legal@aetherguard.com"
              className="text-teal-600 hover:underline"
            >
              legal@aetherguard.com
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
