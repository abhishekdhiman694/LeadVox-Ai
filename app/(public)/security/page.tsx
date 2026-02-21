'use client';

import React, { useEffect, useRef, useState } from 'react';

const SecurityPage = () => {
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

  const securityFeatures = [
    {
      icon: '🔐',
      title: 'End-to-End Encryption',
      description: 'Military-grade encryption for all data in transit and at rest',
      details: [
        'AES-256 encryption standard',
        'TLS 1.3 for data transmission',
        'Zero-knowledge architecture',
        'Encrypted backup systems'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🛡️',
      title: 'Advanced Threat Protection',
      description: 'Real-time monitoring and protection against cyber threats',
      details: [
        'AI-powered threat detection',
        'DDoS protection & mitigation',
        'Intrusion prevention system',
        'Real-time security alerts'
      ],
      color: 'from-blue-500 to-blue-400'
    },
    {
      icon: '🔒',
      title: 'Access Control',
      description: 'Granular permissions and multi-factor authentication',
      details: [
        'Role-based access control (RBAC)',
        'Multi-factor authentication (MFA)',
        'Single Sign-On (SSO) support',
        'IP whitelisting & geo-fencing'
      ],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: '📊',
      title: 'Audit & Compliance',
      description: 'Comprehensive logging and compliance monitoring',
      details: [
        'Complete audit trail logging',
        'Real-time compliance monitoring',
        'Automated compliance reports',
        'SOC 2 Type II certified'
      ],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: '🔍',
      title: 'Vulnerability Management',
      description: 'Proactive security testing and vulnerability scanning',
      details: [
        'Regular penetration testing',
        'Automated vulnerability scans',
        'Bug bounty program',
        'Security patch management'
      ],
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: '💾',
      title: 'Data Protection',
      description: 'Secure data storage with redundancy and backup',
      details: [
        'Encrypted data at rest',
        'Automated backup systems',
        'Geographic data redundancy',
        'Disaster recovery plan'
      ],
      color: 'from-teal-500 to-cyan-500'
    }
  ];

  const securityStats = [
    { value: '99.99%', label: 'Uptime Guarantee', icon: '⚡' },
    { value: '256-bit', label: 'AES Encryption', icon: '🔐' },
    { value: '24/7', label: 'Security Monitoring', icon: '👁️' },
    { value: '<1min', label: 'Threat Response', icon: '⚠️' }
  ];

  const securityLayers = [
    {
      layer: 'Application Layer',
      items: ['Web Application Firewall', 'API Security', 'Input Validation', 'XSS Protection']
    },
    {
      layer: 'Network Layer',
      items: ['DDoS Protection', 'VPN Access', 'Network Segmentation', 'Firewall Rules']
    },
    {
      layer: 'Data Layer',
      items: ['Encryption at Rest', 'Database Security', 'Backup Encryption', 'Data Masking']
    },
    {
      layer: 'Infrastructure Layer',
      items: ['Secure Cloud Hosting', 'Container Security', 'OS Hardening', 'Patch Management']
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
                🛡️ Enterprise-Grade Security
              </span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-blue-700 bg-clip-text text-transparent animate-gradient">
              Security First
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Your data security is our top priority. We employ industry-leading security measures
              to protect your information at every layer.
            </p>

            {/* Security Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {securityStats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 hover:bg-white hover:scale-105 transition-all duration-300"
                >
                  <div className="text-4xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Security Features Grid */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
          Comprehensive Security Features
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFeatures.map((feature, index) => (
            <div
              key={index}
              ref={(el) => { sectionsRef.current[index] = el; }}
              className="opacity-0 translate-y-10 transition-all duration-700"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="group h-full bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 hover:bg-white hover:border-emerald-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20">
                <div className={`inline-block p-4 bg-gradient-to-r ${feature.color} bg-opacity-10 rounded-xl mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <div className="text-5xl">{feature.icon}</div>
                </div>
                <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
                  {feature.title}
                </h3>
                <p className="text-gray-500 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-3">
                  {feature.details.map((detail, idx) => (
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

      {/* Security Layers */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div
          ref={(el) => { sectionsRef.current[6] = el; }}
          className="opacity-0 translate-y-10 transition-all duration-700"
        >
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
            Multi-Layer Defense System
          </h2>
          <div className="max-w-5xl mx-auto space-y-4">
            {securityLayers.map((layer, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 hover:bg-white transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="md:w-1/4">
                    <h3 className="text-xl font-bold bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">
                      {layer.layer}
                    </h3>
                  </div>
                  <div className="md:w-3/4">
                    <div className="flex flex-wrap gap-3">
                      {layer.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-gray-50 backdrop-blur-sm border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-white hover:scale-105 transition-all duration-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications & Standards */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div
          ref={(el) => { sectionsRef.current[7] = el; }}
          className="opacity-0 translate-y-10 transition-all duration-700"
        >
          <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-xl border border-gray-200 rounded-3xl p-12">
            <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
              Security Certifications & Standards
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { name: 'ISO 27001', desc: 'Information Security' },
                { name: 'SOC 2 Type II', desc: 'Security & Availability' },
                { name: 'GDPR', desc: 'Data Protection' },
                { name: 'HIPAA', desc: 'Healthcare Compliance' },
                { name: 'PCI DSS', desc: 'Payment Security' },
                { name: 'CCPA', desc: 'Privacy Rights' },
                { name: 'NIST', desc: 'Cybersecurity Framework' },
                { name: 'CSA STAR', desc: 'Cloud Security' }
              ].map((cert, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center p-6 bg-gray-50 backdrop-blur-sm border border-gray-200 rounded-xl hover:bg-white hover:scale-110 transition-all duration-300 cursor-pointer"
                >
                  <div className="text-4xl mb-3">🏆</div>
                  <div className="text-lg font-semibold text-center mb-1">{cert.name}</div>
                  <div className="text-xs text-gray-500 text-center">{cert.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Security Best Practices */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div
          ref={(el) => { sectionsRef.current[8] = el; }}
          className="opacity-0 translate-y-10 transition-all duration-700"
        >
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
            Our Security Commitments
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                title: 'Regular Security Audits',
                description: 'Independent third-party security audits conducted quarterly to ensure compliance and identify potential vulnerabilities.',
                icon: '🔍'
              },
              {
                title: 'Employee Training',
                description: 'Mandatory security awareness training for all employees with regular updates on latest security threats and best practices.',
                icon: '👥'
              },
              {
                title: 'Incident Response',
                description: 'Dedicated 24/7 security operations center with rapid incident response protocols and transparent communication.',
                icon: '🚨'
              },
              {
                title: 'Data Privacy',
                description: 'Strict data handling policies ensuring your information is never shared, sold, or used without explicit consent.',
                icon: '🔒'
              }
            ].map((practice, index) => (
              <div
                key={index}
                className="bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 hover:bg-white hover:scale-105 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{practice.icon}</div>
                <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
                  {practice.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {practice.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 container mx-auto px-6 py-16 pb-24">
        <div
          ref={(el) => { sectionsRef.current[9] = el; }}
          className="opacity-0 translate-y-10 transition-all duration-700"
        >
          <div className="max-w-3xl mx-auto text-center bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-3xl p-12">
            <h2 className="text-3xl font-bold mb-4">Security Questions?</h2>
            <p className="text-gray-500 mb-8">
              Our security team is available to discuss our security measures, compliance certifications, and answer any questions you may have.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-purple-500 hover:to-blue-500 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50">
                Contact Security Team
              </button>
              <button className="px-8 py-4 bg-white hover:bg-white/20 border border-gray-300 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105">
                View Security Docs
              </button>
            </div>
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

export default SecurityPage;
