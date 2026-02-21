'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl animate-pulse-slow-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-300/3 rounded-full blur-3xl animate-float"></div>


        {/* AI Robot Image - Left Side - Hidden on mobile */}
        <div className="hidden lg:block absolute -left-20 top-[60%] -translate-y-1/2 w-[500px] h-[500px] opacity-95 animate-float-slow">
          <img
            src="/ai-robot.png"
            alt="AI Call Assistant Robot"
            className="w-full h-full object-contain"
            style={{
              filter: 'drop-shadow(0 0 50px rgba(59, 130, 246, 0.4))',
              mixBlendMode: 'normal'
            }}
          />
        </div>
      </div>

      <div className={`relative z-10 max-w-7xl mx-auto px-6 py-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center">
          <div className="inline-block mb-6">
            <span className="px-6 py-2 bg-gradient-to-r from-blue-500/20 to-blue-400/20 backdrop-blur-sm border border-blue-500/30 rounded-full text-sm font-semibold text-gray-900 animate-fade-in">
              🇮🇳 India's First AI-Powered Lead Generation Platform
            </span>
          </div>

          <h1 className="text-4xl md:text-7xl font-bold leading-tight max-w-5xl mx-auto mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-blue-700 bg-clip-text text-gray-900 animate-gradient">
            AI-Powered Lead Generation & Voice Platform
          </h1>

          <p className="mt-6 text-lg md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Replace call centers, order booking, payment follow-ups, dispatch tracking
            and compliance logs with one encrypted AI platform.
          </p>

          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            <button className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 rounded-full font-semibold text-base md:text-lg text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50">
              Request Demo
            </button>
            <button className="px-8 py-4 bg-white hover:bg-white/20 border border-gray-300 rounded-full font-semibold text-lg text-gray-900 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
              Talk to Sales
            </button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: '10,000+', label: 'Calls Automated' },
              { value: '99.9%', label: 'Uptime SLA' },
              { value: '100%', label: 'Compliant' },
              { value: '24/7', label: 'AI Support' }
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 hover:bg-white hover:scale-105 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
              >
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-gray-900">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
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
    </section>
  );
}
