import { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Privacy Policy | AetherGuard",
  description:
    "How AetherGuard collects, processes, protects, and secures your data. Zero-trust architecture, tenant-level encryption, and full compliance for regulated industries including pharmaceuticals.",
  openGraph: {
    title: "Privacy Policy | AetherGuard",
    description:
      "Enterprise-grade data protection for AI-powered call orchestration and compliance infrastructure.",
  },
};

export default function PrivacyPolicy() {
  return (
    <div
      className={`${inter.variable} ${playfair.variable} font-sans bg-white text-slate-900`}
    >
      <main className="max-w-4xl mx-auto px-8 pt-16 pb-24">
        {/* Hero */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-6xl md:text-7xl leading-[1.05] tracking-tighter mb-6">
            Privacy Policy
          </h1>

          <p className="text-xl text-slate-600 max-w-lg mx-auto">
            We treat your data with the same precision we apply to every
            regulated conversation.
          </p>

          {/* Minimal shield icon */}
          <div className="mt-12 flex justify-center">
            <Image
              src="https://picsum.photos/id/1015/120/120"
              alt="Security shield icon"
              width={120}
              height={120}
              className="opacity-75"
            />
          </div>
        </div>

        <div className="prose prose-slate prose-lg max-w-none">
          <p className="text-slate-600 text-[17px] leading-relaxed">
            AetherGuard Inc. (“AetherGuard”, “we”, “us”, “our”) operates an
            AI-powered call-orchestration, order-management, and compliance
            platform built exclusively for regulated industries, including
            pharmaceuticals, biotechnology, medical devices, and clinical
            research organizations.
          </p>

          <p className="text-slate-600 text-[17px] leading-relaxed">
            This Privacy Policy explains how we collect, use, protect, and
            handle personal data when you use our platform (the “Service”). We
            are committed to the highest standards of data protection, security,
            and regulatory compliance (HIPAA, GDPR, 21 CFR Part 11, GxP, ISO
            27001, SOC 2 Type II).
          </p>

          <h2 className="font-serif text-4xl mt-16 mb-8 tracking-tight">
            1. Information We Collect
          </h2>

          <div className="grid md:grid-cols-2 gap-12 not-prose">
            <div className="space-y-8">
              <div>
                <h3 className="uppercase text-teal-600 text-xs font-bold tracking-widest mb-3">
                  Account &amp; User Data
                </h3>
                <ul className="text-slate-600 space-y-2 text-[17px]">
                  <li>● Name, email, job title, company affiliation</li>
                  <li>● Authentication credentials (hashed)</li>
                  <li>● Role-based access permissions</li>
                </ul>
              </div>

              <div>
                <h3 className="uppercase text-teal-600 text-xs font-bold tracking-widest mb-3">
                  Call &amp; Communication Data
                </h3>
                <ul className="text-slate-600 space-y-2 text-[17px]">
                  <li>● Call recordings (audio)</li>
                  <li>● Real-time transcripts</li>
                  <li>
                    ● Metadata (caller/callee, duration, timestamps, outcome
                    tags)
                  </li>
                  <li>● AI-generated summaries &amp; compliance flags</li>
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="uppercase text-teal-600 text-xs font-bold tracking-widest mb-3">
                  Customer &amp; Order Data
                </h3>
                <ul className="text-slate-600 space-y-2 text-[17px]">
                  <li>● CRM records, HCP/HCO details</li>
                  <li>● Order history, prescriptions, sample requests</li>
                  <li>● Interaction notes</li>
                </ul>
              </div>

              <div>
                <h3 className="uppercase text-teal-600 text-xs font-bold tracking-widest mb-3">
                  Payment &amp; Billing Data
                </h3>
                <ul className="text-slate-600 space-y-2 text-[17px]">
                  <li>
                    ● Processed exclusively by Stripe (we never store card
                    numbers)
                  </li>
                  <li>● Invoice records</li>
                </ul>
              </div>

              <div>
                <h3 className="uppercase text-teal-600 text-xs font-bold tracking-widest mb-3">
                  Operational Metadata
                </h3>
                <ul className="text-slate-600 space-y-2 text-[17px]">
                  <li>● IP addresses, device fingerprints, session logs</li>
                  <li>● Audit trails</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="font-serif text-4xl mt-20 mb-8 tracking-tight">
            2. How We Use Your Information
          </h2>
          <p className="text-slate-600 text-[17px] leading-relaxed">
            We process data solely to deliver the Service, ensure regulatory
            compliance, improve AI models (only with explicit customer consent
            via data-processing addendum), and meet legal obligations.
          </p>

          <h2 className="font-serif text-4xl mt-20 mb-8 tracking-tight">
            3. Zero-Trust Architecture &amp; Security
          </h2>

          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-12 mb-16">
            <div className="flex gap-12 items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-xl mb-6">
                  Key Technical Controls
                </h3>
                <ul className="space-y-6 text-slate-700">
                  <li className="flex gap-4">
                    <span className="text-teal-600 font-bold text-2xl mt-[-4px]">
                      01
                    </span>
                    <div>
                      <div className="font-semibold">
                        Tenant-Level Encryption
                      </div>
                      <div className="text-sm text-slate-500 mt-1">
                        Every tenant’s data is encrypted at rest with unique
                        AES-256 keys managed via AWS KMS. Keys are never shared
                        across tenants.
                      </div>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-teal-600 font-bold text-2xl mt-[-4px]">
                      02
                    </span>
                    <div>
                      <div className="font-semibold">Zero-Trust Access</div>
                      <div className="text-sm text-slate-500 mt-1">
                        Every request is authenticated and authorized in real
                        time (no implicit trust). We use BeyondCorp-style model
                        + Just-In-Time privileges.
                      </div>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-teal-600 font-bold text-2xl mt-[-4px]">
                      03
                    </span>
                    <div>
                      <div className="font-semibold">
                        End-to-End Encryption in Transit
                      </div>
                      <div className="text-sm text-slate-500 mt-1">
                        TLS 1.3 everywhere. Call recordings are encrypted before
                        they leave the browser.
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Minimal geometric security pattern */}
              <div className="hidden md:block w-80 flex-shrink-0">
                <Image
                  src="https://picsum.photos/id/1015/600/420"
                  alt="Abstract encryption geometry"
                  width={600}
                  height={420}
                  className="rounded-3xl shadow-sm"
                />
              </div>
            </div>
          </div>

          <h2 className="font-serif text-4xl mt-20 mb-8 tracking-tight">
            4. Data Retention
          </h2>
          <p className="text-slate-600 text-[17px] leading-relaxed mb-6">
            We retain data only as long as required for the purposes described
            or as mandated by regulation:
          </p>
          <ul className="list-disc pl-6 space-y-3 text-slate-600 text-[17px]">
            <li>
              Call recordings &amp; transcripts: 7 years (pharma GxP
              requirement) unless customer requests earlier deletion
            </li>
            <li>
              Active account data: while the account is active + 90 days
              post-termination
            </li>
            <li>Audit logs: minimum 6 years</li>
            <li>Payment records: 7 years for tax and regulatory compliance</li>
          </ul>

          <h2 className="font-serif text-4xl mt-20 mb-8 tracking-tight">
            5. Your Rights &amp; Choices
          </h2>
          <p className="text-slate-600 text-[17px] leading-relaxed">
            You (or your Data Protection Officer) may request access,
            rectification, deletion, portability, or restriction of processing
            at any time. We respond within 30 days (or 72 hours for urgent GDPR
            requests).
          </p>

          <h2 className="font-serif text-4xl mt-20 mb-8 tracking-tight">
            6. Breach Notification
          </h2>
          <p className="text-slate-600 text-[17px] leading-relaxed">
            In the unlikely event of a data breach affecting personal data, we
            will notify affected customers and supervisory authorities within 72
            hours of discovery, as required by GDPR and other applicable laws.
          </p>

          <h2 className="font-serif text-4xl mt-20 mb-8 tracking-tight">
            7. International Data Transfers
          </h2>
          <p className="text-slate-600 text-[17px] leading-relaxed">
            Our primary infrastructure is in the United States and EU
            (Frankfurt). When data moves across borders we rely on Standard
            Contractual Clauses (SCCs), Binding Corporate Rules, and adequacy
            decisions.
          </p>

          <div className="mt-20 pt-12 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-sm">
              Questions? Please contact our Privacy Team at{" "}
              <a
                href="mailto:privacy@aetherguard.com"
                className="text-teal-600 hover:underline"
              >
                privacy@aetherguard.com
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
