"use client";

import React from "react";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 selection:bg-blue-50">
      {/* Google Fonts Import */}
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Inter:wght@400;500;600&display=swap");

        .heading-serif {
          font-family: "Playfair Display", serif;
        }
        .body-sans {
          font-family: "Inter", sans-serif;
        }
      `}</style>

      <div className="max-w-4xl mx-auto px-6 py-24 sm:py-32 body-sans">
        {/* Hero Section */}
        <header className="mb-24">
          <h1 className="heading-serif text-5xl md:text-7xl mb-8 text-slate-950 tracking-tight leading-tight">
            Bridging the gap between{" "}
            <span className="italic">intelligence</span> and{" "}
            <span className="italic">integrity</span>.
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed max-w-2xl">
            We build the invisible infrastructure that powers high-stakes
            communication in the world’s most regulated industries.
          </p>
        </header>

        {/* Narrative Content */}
        <main className="space-y-20 text-slate-700 text-lg leading-relaxed">
          {/* Section 1: The Genesis */}
          <section>
            <h2 className="heading-serif text-3xl mb-8 text-slate-950">
              The Regulated Friction
            </h2>
            <p className="mb-6">
              In the world of pharmaceuticals and life sciences, innovation
              moves at the speed of light—but the systems used to manage patient
              calls, orders, and compliance have remained anchored in the past.
              We founded this platform after seeing a recurring, systemic
              problem: the "general market" SaaS tools were either too brittle
              for high-volume orchestration or too porous for strict regulatory
              oversight.
            </p>
            <p>
              When a healthcare provider calls to place a critical order or a
              patient reports a side effect, the technology facilitating that
              interaction cannot afford to be "good enough." It must be perfect.
              It must be auditable. And above all, it must be secure. We saw the
              friction between the need for AI-driven efficiency and the
              absolute requirement for privacy, and we decided to build a
              solution that refused to compromise on either.
            </p>
          </section>

          {/* Section 2: The Problem with Legacy */}
          <section>
            <h2 className="heading-serif text-3xl mb-8 text-slate-950">
              Why Traditional Systems Fail
            </h2>
            <p className="mb-6">
              Traditional call centers and order management systems were built
              as silos. They were never designed to handle the complex data
              flows required by modern compliance mandates. At scale, these
              legacy systems become liabilities—they leak metadata, they fail to
              provide clear audit trails, and they lack the intelligence to
              route communications based on regulatory priority.
            </p>
            <p>
              By the time a pharmaceutical company realizes their infrastructure
              is inadequate, it is usually during an audit or, worse, a security
              breach. We believe that compliance should not be a reactive
              "check-the-box" exercise; it should be the foundation upon which
              every call is orchestrated and every order is processed.
            </p>
          </section>

          {/* Section 3: The Zero-Trust Pillar */}
          <section className="bg-slate-950 text-slate-300 p-12 rounded-3xl shadow-2xl">
            <h2 className="heading-serif text-3xl mb-8 text-white">
              Our Architecture of Trust
            </h2>
            <p className="mb-6">
              To solve this, we pioneered a **Zero-Trust SaaS Model**. This
              means we don’t just ask for your trust; we build an architecture
              that makes trust verifiable. Through tenant-level isolation and
              encryption-by-default, we ensure that your data is yours alone.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-10">
              <div>
                <h3 className="text-white font-semibold mb-2">
                  Absolute Isolation
                </h3>
                <p className="text-sm">
                  Every enterprise partner operates in a cryptographically
                  segregated environment. There is no "shared" data layer—your
                  transcripts and orders are invisible to everyone but you.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">
                  Responsible AI
                </h3>
                <p className="text-sm">
                  Our AI models are trained for accuracy and compliance, not for
                  general-purpose chatter. We prioritize intent extraction and
                  regulatory verification above all else.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: The Vision */}
          <section>
            <h2 className="heading-serif text-3xl mb-8 text-slate-950">
              Our Vision for the Future
            </h2>
            <p className="mb-6">
              We are starting with pharmaceuticals, but our vision extends to
              every industry where a single piece of data can change a life.
              From financial services to legal infrastructure, we are building
              the standard for "Regulatory Intelligence." We believe in a future
              where AI handles the complexity of compliance so that humans can
              focus on the empathy of care.
            </p>
            <p>
              As we grow, we remain committed to our core principles:
              transparency, auditability, and the relentless pursuit of
              security. We aren't just a software company; we are your partner
              in navigating the complex landscape of the modern regulated world.
            </p>
          </section>

          {/* Sign-off */}
          <footer className="pt-16 border-t border-slate-100 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-slate-900 rounded-full mb-6"></div>
            <p className="heading-serif text-2xl text-slate-950 mb-2">
              The Founding Team
            </p>
            <p className="text-slate-500 font-medium italic">
              Building the infrastructure of integrity.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default AboutUs;
