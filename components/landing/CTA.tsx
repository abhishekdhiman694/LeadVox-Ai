'use client';

import { useEffect, useRef } from 'react';

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-28 bg-gradient-to-br from-white via-gray-50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      </div>

      <div
        ref={sectionRef}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center opacity-0 translate-y-10 transition-all duration-700"
      >
        <div className="bg-gradient-to-r from-blue-500/10 to-blue-400/10 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-12">
          <div className="inline-block mb-6">
            <span className="px-6 py-2 bg-gradient-to-r from-blue-500/20 to-blue-400/20 backdrop-blur-sm border border-blue-500/30 rounded-full text-sm font-semibold text-gray-900">
              💊 Pharma-First Platform
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-blue-700 bg-clip-text text-gray-900">
            Built for Pharma Companies That Take Compliance Seriously
          </h2>

          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Join leading pharmaceutical companies using AI to automate operations while maintaining the highest compliance standards.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-full font-semibold text-lg text-gray-900 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50">
              Request a Demo
            </button>
            <button className="px-8 py-4 bg-white hover:bg-white/20 border border-gray-300 rounded-full font-semibold text-lg text-gray-900 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
              View Pricing
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span className="text-blue-600">✓</span>
              <span>SOC 2 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-600">✓</span>
              <span>GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-600">✓</span>
              <span>ISO 27001</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-600">✓</span>
              <span>HIPAA Ready</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-up {
          animation: slide-up 0.7s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
