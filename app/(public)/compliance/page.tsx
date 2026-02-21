'use client';

import React, { useEffect, useRef, useState } from 'react';

const CompliancePage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setIsVisible(true);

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

  const complianceData = [
    {
      icon: '🔒',
      title: 'Data Privacy',
      description: 'We prioritize your privacy with end-to-end encryption and strict data protection protocols.',
      details: [
        'End-to-end encryption for all communications',
        'Zero-knowledge architecture',
        'Regular security audits',
        'GDPR & CCPA compliant'
      ]
    },
    {
      icon: '🛡️',
      title: 'Security Standards',
      description: 'Industry-leading security measures to protect your sensitive information.',
      details: [
        'ISO 27001 certified',
        'SOC 2 Type II compliant',
        'Multi-factor authentication',
        'Advanced threat detection'
      ]
    },
    {
      icon: '📋',
      title: 'Regulatory Compliance',
      description: 'Full compliance with international data protection and privacy regulations.',
      details: [
        'GDPR compliance',
        'HIPAA ready',
        'PCI DSS certified',
        'Regular compliance audits'
      ]
    },
    {
      icon: '🌐',
      title: 'Data Governance',
      description: 'Transparent data handling practices with complete user control.',
      details: [
        'Data residency options',
        'Right to be forgotten',
        'Data portability',
        'Transparent data usage'
      ]
    },
    {
      icon: '🔐',
      title: 'Access Control',
      description: 'Granular access controls and role-based permissions for enhanced security.',
      details: [
        'Role-based access control',
        'Audit logging',
        'Session management',
        'IP whitelisting'
      ]
    },
    {
      icon: '📊',
      title: 'Transparency',
      description: 'Clear and accessible information about our data practices and policies.',
      details: [
        'Regular transparency reports',
        'Open communication channels',
        'Privacy policy updates',
        'User notification system'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white text-gray-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Hero Section */}
      <div className={`relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-6 pt-20 pb-16">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="px-6 py-2 bg-gradient-to-r from-blue-500/20 to-blue-400/20 backdrop-blur-sm border border-blue-500/30 rounded-full text-sm font-semibold animate-fade-in">
                🔒 Trusted & Secure
              </span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-blue-700 bg-clip-text text-transparent animate-gradient">
              Compliance & Security
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Your trust is our priority. We maintain the highest standards of security,
              privacy, and regulatory compliance to protect your data.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-6 py-3 bg-white backdrop-blur-md border border-gray-300 rounded-lg hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold">99.9%</div>
                <div className="text-sm text-gray-500">Uptime SLA</div>
              </div>
              <div className="px-6 py-3 bg-white backdrop-blur-md border border-gray-300 rounded-lg hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold">256-bit</div>
                <div className="text-sm text-gray-500">Encryption</div>
              </div>
              <div className="px-6 py-3 bg-white backdrop-blur-md border border-gray-300 rounded-lg hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm text-gray-500">Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Cards Grid */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complianceData.map((item, index) => (
            <div
              key={index}
              ref={(el) => { sectionsRef.current[index] = el; }}
              className="opacity-0 translate-y-10 transition-all duration-700"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="group h-full bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 hover:bg-white hover:border-emerald-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20">
                <div className="text-5xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
                  {item.title}
                </h3>
                <p className="text-gray-500 mb-6 leading-relaxed">
                  {item.description}
                </p>
                <ul className="space-y-3">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                      <span className="text-blue-600 mt-1 flex-shrink-0">✓</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications Section */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div
          ref={(el) => { sectionsRef.current[6] = el; }}
          className="opacity-0 translate-y-10 transition-all duration-700"
        >
          <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-xl border border-gray-200 rounded-3xl p-12">
            <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
              Our Certifications
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {['ISO 27001', 'SOC 2', 'GDPR', 'HIPAA'].map((cert, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center p-6 bg-gray-50 backdrop-blur-sm border border-gray-200 rounded-xl hover:bg-white hover:scale-110 transition-all duration-300 cursor-pointer"
                >
                  <div className="text-4xl mb-3">🏆</div>
                  <div className="text-lg font-semibold">{cert}</div>
                  <div className="text-xs text-gray-500 mt-1">Certified</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="relative z-10 container mx-auto px-6 py-16 pb-24">
        <div
          ref={(el) => { sectionsRef.current[7] = el; }}
          className="opacity-0 translate-y-10 transition-all duration-700"
        >
          <div className="max-w-3xl mx-auto text-center bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-3xl p-12">
            <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
            <p className="text-gray-500 mb-8">
              Our compliance team is here to help. Reach out with any questions about our security practices or certifications.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-purple-500 hover:to-blue-500 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50">
              Contact Compliance Team
            </button>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes slide-up {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }

        @keyframes pulse-slow-delayed {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.15);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          33% {
            transform: translate(30px, -30px);
          }
          66% {
            transform: translate(-20px, 20px);
          }
        }

        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-slide-up {
          animation: slide-up 0.7s ease-out forwards;
        }

        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }

        .animate-pulse-slow-delayed {
          animation: pulse-slow-delayed 10s ease-in-out infinite;
        }

        .animate-float {
          animation: float 20s ease-in-out infinite;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default CompliancePage;
