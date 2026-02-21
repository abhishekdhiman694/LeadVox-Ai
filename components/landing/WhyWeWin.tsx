'use client';

import { useEffect, useRef } from 'react';

export default function WhyWeWin() {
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

  const comparisons = [
    { old: 'Fragmented tools', new: 'One Operating System', icon: '🔧' },
    { old: 'Flat SaaS pricing', new: 'Usage-based billing', icon: '💰' },
    { old: 'No audit trail', new: 'Immutable evidence', icon: '📋' },
    { old: 'Blind AI decisions', new: 'Explainable AI', icon: '🧠' },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-white via-gray-50 to-white">
      <div
        ref={sectionRef}
        className="max-w-7xl mx-auto px-6 opacity-0 translate-y-10 transition-all duration-700"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-gray-900">
            Why This Platform Wins
          </h2>
          <p className="text-xl text-gray-600">
            Built different from the ground up
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {comparisons.map((comparison, index) => (
            <div
              key={index}
              className="bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 hover:bg-white hover:scale-105 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">❌</span>
                    <span className="text-gray-500 line-through">{comparison.old}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">✅</span>
                    <span className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-gray-900">
                      {comparison.new}
                    </span>
                  </div>
                </div>
                <div className="text-5xl">{comparison.icon}</div>
              </div>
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
