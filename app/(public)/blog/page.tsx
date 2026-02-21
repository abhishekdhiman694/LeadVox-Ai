"use client";

import React from "react";

const BlogIndex = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-50 selection:text-blue-700">
      {/* Editorial Typography & Transitions */}
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap");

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

        .article-card:hover .article-title {
          text-decoration: underline;
          text-decoration-thickness: 1px;
          text-underline-offset: 4px;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-8 py-24 sm:py-40 body-sans">
        {/* Editorial Header */}
        <header className="mb-32 border-b border-slate-100 pb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="text-blue-600 font-semibold tracking-[0.2em] uppercase text-xs mb-6 block">
                The Journal
              </span>
              <h1 className="heading-serif text-6xl md:text-8xl mb-10 text-slate-950 tracking-tighter leading-[0.85]">
                Orchestration <br />& <span className="italic">Oversight.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed">
                Technical analysis on the intersection of AI-driven
                communication, pharmacological compliance, and the future of
                regulated infrastructure.
              </p>
            </div>
            <div className="hidden md:block text-right pb-2">
              <p className="text-xs uppercase tracking-widest text-slate-400 font-medium">
                Issue No. 04
              </p>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-medium">
                February 2026
              </p>
            </div>
          </div>
        </header>

        {/* Category Navigation */}
        <nav className="flex flex-wrap gap-8 mb-24 pb-4 border-b border-slate-50 text-sm font-medium text-slate-400">
          {[
            "All Insights",
            "Engineering",
            "Regulatory Compliance",
            "AI & Ethics",
            "Pharma Operations",
            "Security Architecture",
          ].map((cat, i) => (
            <button
              key={cat}
              className={`${i === 0 ? "text-slate-950 border-b border-slate-950" : "hover:text-slate-600"} pb-4 transition-all`}
            >
              {cat}
            </button>
          ))}
        </nav>

        {/* Featured Article: Hero Layout */}
        <section className="mb-40 group cursor-pointer article-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="aspect-[16/9] bg-slate-50 overflow-hidden rounded-sm relative">
                {/* Image Placeholder: Abstract 3D render of secure nodes or a minimal laboratory setting */}
                <div className="absolute inset-0 flex items-center justify-center p-12 text-center text-slate-300 italic text-sm">
                  [Image: Abstract visualization of Zero-Trust data encryption
                  in a pharmaceutical supply chain context]
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-widest uppercase text-blue-600 mb-4 block">
                Security Architecture
              </span>
              <h2 className="heading-serif text-4xl md:text-5xl mb-6 text-slate-950 leading-tight article-title transition-all">
                The Zero-Trust Mandate: Why Traditional Pharma Systems are
                Failing the AI Test.
              </h2>
              <p className="text-slate-500 leading-relaxed mb-8">
                As Large Language Models begin to orchestrate clinical calls,
                the traditional "perimeter" security model has become obsolete.
                We explore the necessity of tenant-level cryptographic
                isolation...
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100"></div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Dr. Helena Vance
                  </p>
                  <p className="text-xs text-slate-400">
                    Chief Technology Officer
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32">
          {/* Post 1 */}
          <article className="group cursor-pointer article-card">
            <div className="aspect-[4/3] bg-slate-50 mb-8 rounded-sm overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-slate-300 italic text-xs">
                [Image: High-contrast macro photography of mechanical watch
                movements, representing precision orchestration]
              </div>
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-4 block">
              Engineering
            </span>
            <h3 className="heading-serif text-2xl mb-4 text-slate-950 article-title">
              Scaling Call Orchestration to 1M Minutes: Lessons in Latency.
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              A deep dive into the engineering challenges of real-time AI
              transcription within high-volume pharmaceutical order desks.
            </p>
            <p className="text-xs text-slate-400 uppercase tracking-widest">
              12 Min Read • Feb 04
            </p>
          </article>

          {/* Post 2 */}
          <article className="group cursor-pointer article-card">
            <div className="aspect-[4/3] bg-slate-50 mb-8 rounded-sm overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-slate-300 italic text-xs">
                [Image: Minimalist architectural rendering of a clean room,
                symbolizing regulatory compliance]
              </div>
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-4 block">
              Regulatory Compliance
            </span>
            <h3 className="heading-serif text-2xl mb-4 text-slate-950 article-title">
              HIPAA, GxP, and the LLM: Navigating Modern Audits.
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              How to maintain an immutable audit trail when AI models are
              generating proprietary clinical data.
            </p>
            <p className="text-xs text-slate-400 uppercase tracking-widest">
              15 Min Read • Jan 28
            </p>
          </article>

          {/* Post 3 */}
          <article className="group cursor-pointer article-card">
            <div className="aspect-[4/3] bg-slate-50 mb-8 rounded-sm overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-slate-300 italic text-xs">
                [Image: Conceptual digital art showing fragmented data
                coalescing into a structured sphere]
              </div>
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-4 block">
              Pharma Operations
            </span>
            <h3 className="heading-serif text-2xl mb-4 text-slate-950 article-title">
              The Future of Pharmacy Benefit Management Automation.
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Streamlining the bridge between patient inquiries and fulfillment
              centers through intelligent routing.
            </p>
            <p className="text-xs text-slate-400 uppercase tracking-widest">
              9 Min Read • Jan 20
            </p>
          </article>

          {/* Post 4 */}
          <article className="group cursor-pointer article-card">
            <div className="aspect-[4/3] bg-slate-50 mb-8 rounded-sm overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-slate-300 italic text-xs">
                [Image: Top-down shot of a clean, organized workspace with a
                single focused light beam]
              </div>
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-4 block">
              Product Engineering
            </span>
            <h3 className="heading-serif text-2xl mb-4 text-slate-950 article-title">
              Designing for the "Human-in-the-Loop" Experience.
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Why pharmaceutical AI requires high-fidelity UI to ensure manual
              verification of dosage and intent.
            </p>
            <p className="text-xs text-slate-400 uppercase tracking-widest">
              11 Min Read • Jan 15
            </p>
          </article>
        </div>

        {/* Newsletter / Subscription Section */}
        <section className="mt-60 border-t border-slate-900 pt-32 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <h2 className="heading-serif text-5xl mb-8 leading-tight">
                Quarterly <br />
                Technical Briefings.
              </h2>
              <p className="text-xl text-slate-500 font-light leading-relaxed">
                Join 5,000+ enterprise leaders receiving our long-form analysis
                on the evolution of regulated systems and AI.
              </p>
            </div>
            <div className="flex flex-col justify-center">
              <div className="border-b border-slate-300 pb-4 mb-12">
                <input
                  type="email"
                  placeholder="professional@organization.com"
                  className="bg-transparent w-full text-2xl heading-serif focus:outline-none placeholder:text-slate-200"
                />
              </div>
              <button className="self-start px-12 py-5 bg-slate-950 text-white rounded-full text-sm font-semibold tracking-widest uppercase hover:bg-blue-600 transition-all">
                Subscribe to Briefing
              </button>
              <p className="mt-8 text-xs text-slate-400 italic">
                By subscribing, you agree to our Privacy Policy regarding the
                handling of professional data.
              </p>
            </div>
          </div>
        </section>

        {/* Closing Quote */}
        <section className="mt-40 text-center py-40 border-t border-slate-50">
          <p className="heading-serif text-3xl italic text-slate-300 max-w-4xl mx-auto leading-relaxed">
            "Software in the pharmaceutical space isn't just about efficiency;
            it's about the technical stewardship of human health data."
          </p>
        </section>
      </div>
    </div>
  );
};

export default BlogIndex;
