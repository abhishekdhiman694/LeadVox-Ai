"use client";

import React from "react";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-50 selection:text-blue-700">
      {/* Dynamic Font Injection */}
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap");

        .heading-serif {
          font-family: "Playfair Display", serif;
        }
        .body-sans {
          font-family: "Inter", sans-serif;
          letter-spacing: -0.01em;
        }
        .text-justify-custom {
          text-align: justify;
          text-justify: inter-word;
        }
      `}</style>

      <div className="max-w-5xl mx-auto px-8 py-24 sm:py-40 body-sans">
        {/* Header Section */}
        <header className="mb-32">
          <span className="text-blue-600 font-semibold tracking-widest uppercase text-xs mb-4 block">
            Institutional Engagement
          </span>
          <h1 className="heading-serif text-6xl md:text-8xl mb-10 text-slate-950 tracking-tighter leading-[0.9]">
            Begin a <br />
            <span className="italic">Consultation.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed max-w-3xl">
            Our engagement model is built for the complexities of the
            pharmaceutical sector. We don’t just sell software; we architect
            compliant communication ecosystems.
          </p>
        </header>

        {/* Section: How we engage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-40">
          <div className="md:col-span-5">
            <h2 className="heading-serif text-3xl mb-6 text-slate-950">
              The Engagement Journey
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Transitioning to an AI-powered orchestration model requires more
              than a login. It requires a deep alignment on security, data
              residency, and regulatory adherence.
            </p>
          </div>
          <div className="md:col-span-7 space-y-12">
            <div>
              <h3 className="font-semibold text-slate-950 mb-2">
                01. Discovery & Compliance Scoping
              </h3>
              <p className="text-slate-500 text-base">
                We begin with a deep-dive into your current telephony and order
                management workflows, identifying specific GxP or HIPAA
                requirements unique to your operation.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-950 mb-2">
                02. Tailored Architectural Demo
              </h3>
              <p className="text-slate-500 text-base">
                Rather than a generic walkthrough, we demonstrate how our AI
                orchestration handles your specific SKU complexities and
                compliance logic in real-time.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-950 mb-2">
                03. Security & DPIA Review
              </h3>
              <p className="text-slate-500 text-base">
                Our legal and technical teams work directly with your DPO to
                review our Zero-Trust architecture, ensuring every data flow
                meets your internal security standards.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start border-t border-slate-100 pt-24">
          {/* Form Content / Info */}
          <section className="space-y-10">
            <div>
              <h2 className="heading-serif text-4xl mb-6">
                Global Support Channels
              </h2>
              <p className="text-slate-600 mb-8">
                For our existing enterprise partners, we offer 24/7 dedicated
                technical support. For new inquiries, our team typically
                responds within one business day with a structured briefing
                document.
              </p>
            </div>

            <div className="space-y-6">
              <div className="p-6 border border-slate-100 hover:border-blue-200 transition-colors rounded-lg">
                <h4 className="font-bold text-slate-900 mb-1">
                  Sales & Partnerships
                </h4>
                <p className="text-slate-500 text-sm mb-2">
                  For custom enterprise licensing and global orchestration
                  strategies.
                </p>
                <span className="text-blue-600 font-medium">
                  partnerships@platform-saas.com
                </span>
              </div>

              <div className="p-6 border border-slate-100 hover:border-blue-200 transition-colors rounded-lg">
                <h4 className="font-bold text-slate-900 mb-1">
                  Compliance & Legal
                </h4>
                <p className="text-slate-500 text-sm mb-2">
                  Direct access to our DPO for security audits and DPIA
                  inquiries.
                </p>
                <span className="text-blue-600 font-medium">
                  compliance@platform-saas.com
                </span>
              </div>
            </div>
          </section>

          {/* Minimalist "Form" Guidance */}
          <section className="bg-slate-50 p-12 rounded-3xl">
            <h3 className="heading-serif text-2xl mb-8">Request a Briefing</h3>
            <p className="text-slate-500 text-sm mb-10 leading-relaxed">
              To ensure we route your inquiry to the correct specialist, please
              include your organization's primary regulatory jurisdiction and
              the scale of your monthly call volumes.
            </p>

            {/* Form Placeholder Stubs */}
            <div className="space-y-8">
              <div className="border-b border-slate-300 pb-2">
                <label className="text-xs uppercase tracking-widest text-slate-400">
                  Full Name
                </label>
                <div className="h-6"></div>
              </div>
              <div className="border-b border-slate-300 pb-2">
                <label className="text-xs uppercase tracking-widest text-slate-400">
                  Professional Email
                </label>
                <div className="h-6"></div>
              </div>
              <div className="border-b border-slate-300 pb-2">
                <label className="text-xs uppercase tracking-widest text-slate-400">
                  Inquiry Type
                </label>
                <div className="h-6"></div>
              </div>
              <div className="pt-4">
                <button className="bg-slate-900 text-white px-10 py-4 rounded-full text-sm font-medium hover:bg-blue-600 transition-all">
                  Submit Request
                </button>
              </div>
            </div>

            <p className="mt-12 text-[10px] text-slate-400 uppercase tracking-widest text-center">
              Protected by Enterprise-Grade Encryption
            </p>
          </section>
        </div>

        {/* Closing Vision Section */}
        <section className="mt-40 text-center py-24 border-y border-slate-100">
          <h2 className="heading-serif text-4xl mb-6">
            A Partnership Built on Precision.
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Our platform is more than a tool—it is a commitment to the
            reliability of your most critical communication channels.
          </p>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;
