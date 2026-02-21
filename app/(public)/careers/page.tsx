"use client";

import React from "react";

const CareersPage = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-50">
      {/* Typography & Global Styles */}
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@300;400;500;600&display=swap");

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

      <div className="max-w-6xl mx-auto px-8 py-24 sm:py-44 body-sans">
        {/* Hero Section */}
        <header className="mb-40 max-w-4xl">
          <span className="text-blue-600 font-semibold tracking-widest uppercase text-xs mb-6 block">
            Join the Mission
          </span>
          <h1 className="heading-serif text-6xl md:text-8xl mb-12 text-slate-950 tracking-tighter leading-[0.95]">
            Build the systems that <br />
            <span className="italic">cannot fail.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed">
            We are looking for engineers, designers, and thinkers who find
            beauty in reliability and purpose in the complex intersection of AI
            and global regulation.
          </p>
        </header>

        {/* Section 1: The Philosophy of Work */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-48 items-start">
          <div className="lg:col-span-5">
            <h2 className="heading-serif text-4xl mb-8 leading-tight">
              The Craft of <br />
              Mission-Criticality
            </h2>
            <div className="aspect-[4/5] bg-slate-100 rounded-2xl overflow-hidden relative">
              {/* Image Placeholder: A high-resolution, monochrome photo of a complex architectural structure or clean, minimal hardware infrastructure */}
              <div className="absolute inset-0 flex items-center justify-center p-12 text-center text-slate-400 italic text-sm">
                [Image: A monochrome, high-contrast photograph representing
                architectural precision and technical depth]
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 pt-12">
            <p className="text-xl text-slate-700 leading-relaxed mb-8">
              In the pharmaceutical and regulated sectors, software is more than
              a convenience—it is a lifeline. When we build call orchestration
              or order management systems, we are managing data that directly
              impacts human health and institutional compliance. This
              responsibility dictates our culture.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed mb-8 text-justify-custom">
              We do not subscribe to the "move fast and break things"
              philosophy. Instead, we move with deliberate speed. We value the
              quiet elegance of a well-tested API, the security of a zero-trust
              architecture, and the clarity of a transparent user interface.
              Here, "done" means the system is resilient, auditable, and
              prepared for the edge cases that others ignore.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed text-justify-custom">
              If you are someone who takes pride in the hidden architecture—the
              parts of the system that nobody sees until they work perfectly
              under pressure—you will find your peers here.
            </p>
          </div>
        </section>

        {/* Section 2: Core Values (Visual Grid) */}
        <section className="border-y border-slate-100 py-32 mb-48">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h3 className="heading-serif text-2xl mb-4">Ownership Mindset</h3>
              <p className="text-slate-500 leading-relaxed">
                We provide high autonomy to those who take high responsibility.
                You aren't just shipping code; you are owning a piece of the
                infrastructure that powers global industries.
              </p>
            </div>
            <div>
              <h3 className="heading-serif text-2xl mb-4">
                Intellectual Rigor
              </h3>
              <p className="text-slate-500 leading-relaxed">
                We solve problems that don't have "off-the-shelf" solutions. We
                value first-principles thinking and the ability to navigate
                complex regulatory landscapes with technical creativity.
              </p>
            </div>
            <div>
              <h3 className="heading-serif text-2xl mb-4">Privacy by Design</h3>
              <p className="text-slate-500 leading-relaxed">
                Security is not a department here; it is a shared language. We
                build with the assumption that data is sacred and that our
                platform must be a fortress for our partners.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: The Environment & Growth */}
        <section className="mb-48">
          <div className="max-w-3xl">
            <h2 className="heading-serif text-4xl md:text-5xl mb-10">
              An Environment for Mastery
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Growth at our company isn't measured by a title, but by the
              expansion of your technical and operational horizon. We foster an
              environment where "seniority" is defined by your ability to mentor
              others and your foresight in system design.
            </p>
            <p className="text-lg text-slate-600 mb-12">
              We offer generous learning stipends, dedicated "Research Cycles"
              where teams can explore new AI methodologies or security
              protocols, and a remote-first (but deeply connected) workflow that
              respects your time and your life outside of the terminal.
            </p>
            <div className="h-64 w-full bg-slate-50 rounded-3xl flex items-center justify-center p-8 border border-slate-100">
              {/* Image Placeholder: A conceptual illustration of "Human-AI Collaboration" showing abstract data nodes connecting in an orderly, secure web */}
              <span className="text-slate-400 italic text-sm text-center">
                [Image: Abstract conceptual diagram illustrating the
                intersection of Secure Infrastructure and Human Intelligence]
              </span>
            </div>
          </div>
        </section>

        {/* Section 4: The Hiring Process */}
        <section className="mb-48 bg-slate-50 p-12 md:p-24 rounded-[3rem]">
          <h2 className="heading-serif text-4xl mb-12 text-center">
            Our Thoughtful Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <span className="text-3xl heading-serif italic text-blue-600 mb-4 block">
                01
              </span>
              <h4 className="font-bold mb-2">Technical Discovery</h4>
              <p className="text-sm text-slate-500">
                A peer-level conversation about your craft and previous systems
                you've built.
              </p>
            </div>
            <div className="text-center">
              <span className="text-3xl heading-serif italic text-blue-600 mb-4 block">
                02
              </span>
              <h4 className="font-bold mb-2">Collaborative Problem-Solving</h4>
              <p className="text-sm text-slate-500">
                A live session working through a real-world architectural
                challenge.
              </p>
            </div>
            <div className="text-center">
              <span className="text-3xl heading-serif italic text-blue-600 mb-4 block">
                03
              </span>
              <h4 className="font-bold mb-2">Cultural Alignment</h4>
              <p className="text-sm text-slate-500">
                Meeting the leadership team to discuss our mission and your
                long-term goals.
              </p>
            </div>
            <div className="text-center">
              <span className="text-3xl heading-serif italic text-blue-600 mb-4 block">
                04
              </span>
              <h4 className="font-bold mb-2">The Engagement</h4>
              <p className="text-sm text-slate-500">
                A transparent offer with clear expectations for your role and
                equity.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Open Roles */}
        <section id="open-roles">
          <div className="flex justify-between items-end mb-16">
            <h2 className="heading-serif text-5xl">Open Opportunities</h2>
            <p className="text-slate-400 font-medium">Remote / Global</p>
          </div>

          <div className="space-y-4">
            {[
              "Principal Infrastructure Engineer",
              "Lead Product Designer (Regulated Systems)",
              "AI Compliance Specialist",
              "Senior Full-Stack Engineer (Next.js/Node)",
              "Head of Customer Success",
            ].map((role) => (
              <div
                key={role}
                className="group flex justify-between items-center py-8 border-t border-slate-100 hover:px-4 transition-all duration-300 cursor-pointer"
              >
                <div>
                  <h3 className="text-2xl font-medium group-hover:text-blue-600 transition-colors">
                    {role}
                  </h3>
                  <p className="text-slate-500 mt-1">Full-time • Remote</p>
                </div>
                <div className="h-10 w-10 border border-slate-200 rounded-full flex items-center justify-center group-hover:bg-slate-900 group-hover:border-slate-900 transition-all">
                  <span className="text-slate-900 group-hover:text-white transition-colors">
                    →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Vision */}
        <footer className="mt-48 text-center py-24 border-t border-slate-100">
          <p className="heading-serif text-3xl mb-8">
            Not seeing the right role?
          </p>
          <p className="text-slate-500 max-w-xl mx-auto mb-10">
            We are always interested in meeting exceptional people who are
            passionate about the future of regulated infrastructure.
          </p>
          <a
            href="mailto:talent@enterprise-platform.com"
            className="inline-block border-b-2 border-slate-900 pb-1 font-bold hover:text-blue-600 hover:border-blue-600 transition-all"
          >
            Reach out to our Talent Team
          </a>
        </footer>
      </div>
    </div>
  );
};

export default CareersPage;
