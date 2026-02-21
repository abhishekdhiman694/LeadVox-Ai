'use client';

import { useEffect, useRef } from 'react';

export default function SecuritySection() {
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

  const securityFeatures = [
    { icon: '🔐', title: 'Zero-Trust Architecture', desc: 'Never trust, always verify' },
    { icon: '🔑', title: 'Per-Company Encryption', desc: 'Unique keys for each client' },
    { icon: '🚫', title: 'No Shared Data', desc: 'Complete data isolation' },
    { icon: '👁️', title: 'No Internal Snooping', desc: 'Your data stays private' },
    { icon: '💥', title: 'Permanent Deletion', desc: 'Key deletion destroys data' },
    { icon: '🛡️', title: 'End-to-End Encryption', desc: 'Military-grade security' },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-white via-gray-50 to-white">
      <div
        ref={sectionRef}
        className="max-w-7xl mx-auto px-6 opacity-0 translate-y-10 transition-all duration-700"
      >
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <span className="px-6 py-2 bg-gradient-to-r from-blue-500/20 to-blue-400/20 backdrop-blur-sm border border-blue-500/30 rounded-full text-sm font-semibold text-gray-900">
              🛡️ Enterprise Security
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-gray-900">
            Security by Design
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Zero-trust architecture, per-company encryption keys, no shared data, no internal snooping.
            Deleting a key permanently destroys the data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 hover:bg-white hover:scale-105 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-500">{feature.desc}</p>
            </div>
          ))}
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
