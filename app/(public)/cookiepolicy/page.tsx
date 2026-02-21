"use client";

import React from "react";

const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-blue-50">
      {/* Typography Import */}
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500&display=swap");

        .heading-serif {
          font-family: "Playfair Display", serif;
        }
        .body-sans {
          font-family: "Inter", sans-serif;
        }
      `}</style>

      <div className="max-w-4xl mx-auto px-6 py-20 sm:py-32 body-sans">
        {/* Header */}
        <header className="mb-20">
          <h1 className="heading-serif text-5xl md:text-6xl mb-6 text-slate-950 tracking-tight">
            Cookie Policy
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl">
            This policy outlines our use of cookies and similar tracking
            technologies to ensure platform stability, security, and performance
            for our enterprise partners.
          </p>
          <div className="mt-10 h-px w-full bg-slate-100"></div>
        </header>

        {/* Content Section */}
        <main className="space-y-16 leading-relaxed">
          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-900">
              1. Understanding Tracking Technologies
            </h2>
            <p className="mb-4">
              Our AI-driven orchestration platform utilizes "cookies"—small text
              files stored on your device—and similar technologies like web
              beacons, pixels, and local storage to facilitate technical
              operations. These technologies allow our servers to recognize your
              enterprise session, maintain state across our multi-tenant
              architecture, and ensure that AI-powered order management flows
              remain consistent as you navigate the platform.
            </p>
            <p>
              By using our services, you acknowledge that we use these
              technologies to provide a seamless B2B experience. This policy
              provides a detailed breakdown of the categories of cookies we
              deploy and the specific functions they serve within our secure
              pharmaceutical and regulated-industry ecosystem.
            </p>
          </section>

          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-900">
              2. Essential and Functional Cookies
            </h2>
            <p className="mb-4">
              Essential cookies are strictly necessary for the platform to
              function. They enable core features such as secure authentication,
              session management, and load balancing. Without these cookies, you
              would be unable to access protected areas of the platform or
              manage sensitive order data. These are typically first-party
              session cookies that expire once the browser is closed or the
              enterprise session times out.
            </p>
            <p>
              Functional cookies allow the platform to remember choices you
              make—such as your preferred language, time zone settings, or
              dashboard layout customizations. These cookies ensure that your
              specific configurations for call orchestration and compliance
              monitoring are preserved across different sessions, reducing the
              need for repetitive data entry.
            </p>
          </section>

          <section className="bg-slate-50 p-8 rounded-xl border border-slate-100">
            <h2 className="heading-serif text-3xl mb-6 text-slate-900">
              3. Security and Fraud Prevention
            </h2>
            <p>
              Given the regulated nature of the pharmaceutical industry,
              security is our primary directive. We employ specialized security
              cookies to identify and mitigate operational risks. This includes
              cookies designed to detect bot activity, prevent Cross-Site
              Request Forgery (CSRF) attacks, and verify the integrity of the
              user's session. These technologies help us ensure that call
              recordings and payment data remain accessible only to authorized
              personnel within your specific tenant, upholding our zero-trust
              security architecture.
            </p>
          </section>

          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-900">
              4. Performance and Analytics
            </h2>
            <p className="mb-4">
              We use performance cookies to collect information about how users
              interact with our AI interfaces. This data is aggregated and
              anonymized, focusing on technical metrics such as page load
              speeds, AI response latency, and error rates within the call
              orchestration pipeline. These insights allow our engineering teams
              to optimize platform reliability and ensure that high-volume order
              management remains performant under peak loads.
            </p>
            <p>
              While we may use third-party analytics providers like Google
              Analytics or Mixpanel to process this data, we configure these
              tools to respect privacy-first protocols. This includes IP
              anonymization and the exclusion of any Personal Identifiable
              Information (PII) or proprietary pharmaceutical data from the
              analytics stream.
            </p>
          </section>

          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-900">
              5. Consent and User Control
            </h2>
            <p className="mb-4">
              Upon your first visit to our platform, you are presented with a
              cookie consent management interface. You may choose to accept all
              cookies or customize your preferences to disable non-essential
              (analytics or preference) cookies. Please note that essential and
              security cookies cannot be disabled as they are fundamental to the
              safety and viability of the service.
            </p>
            <p>
              You can also manage or delete cookies directly through your web
              browser settings. Most modern browsers allow you to block all
              cookies or receive a notification before a cookie is set. However,
              disabling all cookies may result in the loss of certain platform
              functionalities, including the inability to maintain a persistent
              login state or utilize real-time AI collaboration features.
            </p>
          </section>

          <section>
            <h2 className="heading-serif text-3xl mb-6 text-slate-900">
              6. Retention and Third-Party Disclosure
            </h2>
            <p>
              The lifespan of our cookies varies depending on their purpose.
              Session cookies are transient and deleted upon browser closure,
              while persistent cookies may remain for a period ranging from 30
              days to 12 months. We do not sell cookie data to third parties. We
              only share information with sub-processors who assist in platform
              operations, such as our cloud infrastructure providers, under
              strict confidentiality agreements as outlined in our Privacy
              Policy and DPA.
            </p>
          </section>

          {/* Footer Contact */}
          <footer className="pt-16 border-t border-slate-100">
            <p className="text-slate-500 text-sm mb-4">
              Last Updated: February 8, 2026
            </p>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Policy Inquiries
            </h3>
            <p className="text-slate-600">
              For further clarification on our use of tracking technologies,
              please contact our Technical Compliance Team at:
              <br />
              <span className="font-medium text-blue-600">
                compliance@platform-orchestration.com
              </span>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default CookiePolicy;
