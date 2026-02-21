'use client';

import { useEffect, useRef, useState } from 'react';

export default function ProblemSolution() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredProblem, setHoveredProblem] = useState<number | null>(null);
  const [hoveredSolution, setHoveredSolution] = useState<number | null>(null);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Stagger the appearance of items
            setTimeout(() => {
              setVisibleItems(Array.from({ length: 5 }, (_, i) => i));
            }, 100);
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

  const problems = [
    { icon: '📞', text: 'Missed and untracked calls', color: 'from-red-500 to-pink-500', iconBg: 'bg-gradient-to-br from-red-100 to-pink-100' },
    { icon: '📝', text: 'Manual order booking', color: 'from-orange-500 to-red-500', iconBg: 'bg-gradient-to-br from-orange-100 to-red-100' },
    { icon: '💸', text: 'Payment leakages', color: 'from-yellow-500 to-orange-500', iconBg: 'bg-gradient-to-br from-yellow-100 to-orange-100' },
    { icon: '📊', text: 'No audit trail', color: 'from-purple-500 to-pink-500', iconBg: 'bg-gradient-to-br from-purple-100 to-pink-100' },
    { icon: '⚠️', text: 'Compliance risk', color: 'from-red-600 to-orange-600', iconBg: 'bg-gradient-to-br from-red-100 to-orange-100' },
  ];

  const solutions = [
    { icon: '🤖', text: 'AI-handled calls with human confirmation', color: 'from-blue-500 to-cyan-500', iconBg: 'bg-gradient-to-br from-blue-100 to-cyan-100' },
    { icon: '✨', text: 'Auto-generated order drafts', color: 'from-cyan-500 to-blue-500', iconBg: 'bg-gradient-to-br from-cyan-100 to-blue-100' },
    { icon: '💰', text: 'Ledger-based billing', color: 'from-blue-600 to-indigo-600', iconBg: 'bg-gradient-to-br from-blue-100 to-indigo-100' },
    { icon: '🔐', text: 'Immutable evidence vault', color: 'from-indigo-500 to-purple-500', iconBg: 'bg-gradient-to-br from-indigo-100 to-purple-100' },
    { icon: '🧠', text: 'Explainable AI decisions', color: 'from-blue-500 to-purple-500', iconBg: 'bg-gradient-to-br from-blue-100 to-purple-100' },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-pulse-slow-delayed"></div>

        {/* LeadVox AI Logo Watermark */}
        <div className="absolute top-[74%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-25 animate-float-slow">
          <img
            src="/logo.png"
            alt=""
            className="w-full h-full object-contain"
            style={{ filter: 'drop-shadow(0 20px 60px rgba(59, 130, 246, 0.5)) brightness(0.8) sepia(0.3) hue-rotate(180deg) saturate(3)' }}
          />
        </div>
      </div>

      <div
        ref={sectionRef}
        className="relative max-w-7xl mx-auto px-6"
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transform Challenges into Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how LeadVox AI addresses every pain point with intelligent automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 relative">
          {/* Connecting Arrow in Center */}
          <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-24 h-24 bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse-slow">
              <span className="text-4xl">→</span>
            </div>
          </div>

          {/* The Problem */}
          <div className="relative">
            <div className="flex items-center gap-3 mb-8 sticky top-4">
              <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-red-500/30">
                ❌
              </div>
              <h3 className="text-3xl font-bold text-gray-900">
                The Problem
              </h3>
            </div>
            <div className="space-y-4">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredProblem(index)}
                  onMouseLeave={() => setHoveredProblem(null)}
                  className={`group relative transition-all duration-500 ${visibleItems.includes(index) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                    }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Connecting Line */}
                  {hoveredProblem === index && (
                    <div className="hidden md:block absolute left-full top-1/2 w-12 h-0.5 bg-gradient-to-r from-red-500 to-transparent animate-pulse"></div>
                  )}

                  <div className={`relative bg-white rounded-2xl p-5 shadow-lg border-2 transition-all duration-300 ${hoveredProblem === index
                    ? 'scale-105 shadow-2xl -translate-y-1 border-red-500'
                    : 'border-gray-100 hover:border-red-300'
                    }`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 ${problem.iconBg} rounded-xl flex items-center justify-center text-3xl shadow-md transform transition-transform duration-300 ${hoveredProblem === index ? 'rotate-12 scale-110' : ''
                        }`}>
                        {problem.icon}
                      </div>
                      <span className="text-gray-700 font-medium flex-1">{problem.text}</span>

                      {/* Animated X Icon */}
                      <div className={`text-red-500 text-2xl transition-all duration-300 ${hoveredProblem === index ? 'rotate-90 opacity-100' : 'opacity-0'
                        }`}>
                        ✕
                      </div>
                    </div>

                    {/* Animated Border Gradient */}
                    {hoveredProblem === index && (
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${problem.color} opacity-10 animate-pulse`}></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our Solution */}
          <div className="relative">
            <div className="flex items-center gap-3 mb-8 sticky top-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30">
                ✅
              </div>
              <h3 className="text-3xl font-bold text-gray-900">
                Our Solution
              </h3>
            </div>
            <div className="space-y-4">
              {solutions.map((solution, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredSolution(index)}
                  onMouseLeave={() => setHoveredSolution(null)}
                  className={`group relative transition-all duration-500 ${visibleItems.includes(index) ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                    }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Connecting Line */}
                  {hoveredSolution === index && (
                    <div className="hidden md:block absolute right-full top-1/2 w-12 h-0.5 bg-gradient-to-l from-blue-500 to-transparent animate-pulse"></div>
                  )}

                  <div className={`relative bg-white rounded-2xl p-5 shadow-lg border-2 transition-all duration-300 ${hoveredSolution === index
                    ? 'scale-105 shadow-2xl -translate-y-1 border-blue-500'
                    : 'border-gray-100 hover:border-blue-300'
                    }`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 ${solution.iconBg} rounded-xl flex items-center justify-center text-3xl shadow-md transform transition-transform duration-300 ${hoveredSolution === index ? 'rotate-12 scale-110' : ''
                        }`}>
                        {solution.icon}
                      </div>
                      <span className="text-gray-700 font-medium flex-1">{solution.text}</span>

                      {/* Animated Checkmark */}
                      <div className={`text-blue-500 text-2xl transition-all duration-300 ${hoveredSolution === index ? 'scale-125 opacity-100' : 'opacity-0'
                        }`}>
                        ✓
                      </div>
                    </div>

                    {/* Animated Border Gradient */}
                    {hoveredSolution === index && (
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${solution.color} opacity-10 animate-pulse`}></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
