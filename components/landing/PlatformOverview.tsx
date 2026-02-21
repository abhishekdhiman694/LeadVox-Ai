'use client';

import { useEffect, useRef } from 'react';

const modules = [
  { icon: '📡', name: 'Telecom Engine', desc: 'Smart call routing & management', color: 'from-blue-500 to-cyan-500' },
  { icon: '🤖', name: 'AI Call Intelligence', desc: 'Natural language processing', color: 'from-blue-500 to-blue-400' },
  { icon: '💊', name: 'Pharma Order Engine', desc: 'Automated order processing', color: 'from-blue-500 to-blue-600' },
  { icon: '💳', name: 'Payments & Follow-ups', desc: 'Automated payment tracking', color: 'from-amber-500 to-orange-500' },
  { icon: '📊', name: 'Billing Ledger', desc: 'Complete financial records', color: 'from-blue-500 to-indigo-500' },
  { icon: '🔐', name: 'Compliance Vault', desc: 'Secure audit trail storage', color: 'from-blue-400 to-cyan-500' },
];

export default function PlatformOverview() {
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);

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

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-gray-900">
            One Integrated Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to run your pharma operations, all in one place
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <div
              key={module.name}
              ref={(el) => { sectionsRef.current[index] = el; }}
              className="opacity-0 translate-y-10 transition-all duration-700"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="group h-full bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 hover:bg-white hover:scale-105 hover:border-blue-500 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20">
                <div className={`inline-block p-4 bg-gradient-to-r ${module.color} bg-opacity-10 rounded-xl mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <span className="text-5xl">{module.icon}</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-gray-900">
                  {module.name}
                </h3>
                <p className="text-gray-500">{module.desc}</p>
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
