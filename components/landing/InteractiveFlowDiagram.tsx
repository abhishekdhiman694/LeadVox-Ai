'use client';

import { useEffect, useState } from 'react';

export default function InteractiveFlowDiagram() {
    const [activeStep, setActiveStep] = useState(0);
    const [isAnimating, setIsAnimating] = useState(true);

    const steps = [
        { icon: '📞', label: 'Incoming Call', color: 'from-blue-500 to-cyan-500' },
        { icon: '🤖', label: 'AI Processing', color: 'from-purple-500 to-blue-500' },
        { icon: '🎯', label: 'Lead Qualification', color: 'from-blue-600 to-indigo-600' },
        { icon: '📅', label: 'Auto Scheduling', color: 'from-indigo-500 to-purple-500' },
        { icon: '✅', label: 'Confirmation', color: 'from-green-500 to-emerald-500' }
    ];

    const integrations = [
        { icon: '📧', name: 'Email', color: 'from-red-500 to-orange-500' },
        { icon: '💬', name: 'SMS', color: 'from-blue-500 to-cyan-500' },
        { icon: '📱', name: 'WhatsApp', color: 'from-green-500 to-emerald-500' },
        { icon: '🔔', name: 'Slack', color: 'from-purple-500 to-pink-500' },
        { icon: '📊', name: 'CRM', color: 'from-indigo-500 to-blue-500' }
    ];

    useEffect(() => {
        if (!isAnimating) return;

        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % steps.length);
        }, 2000);

        return () => clearInterval(interval);
    }, [isAnimating, steps.length]);

    return (
        <section className="relative py-24 bg-gradient-to-br from-white via-blue-50 to-purple-50 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-10 left-10 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300/10 rounded-full blur-3xl animate-pulse-slow-delayed"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        How LeadVox AI Works
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Seamless automation from call to conversion
                    </p>
                </div>

                <div className="mb-20">
                    <div className="relative bg-white rounded-3xl shadow-2xl p-4 md:p-12 border border-gray-100">
                        {/* Flow Steps */}
                        <div className="flex items-center justify-between relative overflow-x-auto py-8 md:overflow-visible">
                            {/* Connection Lines */}
                            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 -translate-y-1/2 z-0"></div>

                            {/* Animated Progress Line */}
                            <div
                                className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 -translate-y-1/2 z-0 transition-all duration-1000"
                                style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
                            ></div>

                            {steps.map((step, index) => (
                                <div key={index} className="relative z-10 flex flex-col items-center min-w-[80px] md:min-w-0 mx-2 md:mx-0">
                                    {/* Step Circle */}
                                    <div
                                        className={`w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center text-2xl md:text-4xl transition-all duration-500 ${index <= activeStep
                                            ? `bg-gradient-to-br ${step.color} shadow-2xl scale-110`
                                            : 'bg-gray-100 scale-100'
                                            }`}
                                    >
                                        <span className={`transition-all duration-300 ${index === activeStep ? 'animate-bounce' : ''
                                            }`}>
                                            {step.icon}
                                        </span>
                                    </div>

                                    {/* Step Label */}
                                    <div className="mt-4 text-center">
                                        <p className={`font-semibold text-sm transition-colors duration-300 ${index <= activeStep ? 'text-gray-900' : 'text-gray-400'
                                            }`}>
                                            {step.label}
                                        </p>
                                    </div>

                                    {/* Pulse Effect for Active Step */}
                                    {index === activeStep && (
                                        <div className="absolute top-0 w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 animate-ping"></div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Control Button */}
                        <div className="mt-12 flex justify-center">
                            <button
                                onClick={() => setIsAnimating(!isAnimating)}
                                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                {isAnimating ? '⏸ Pause Flow' : '▶ Start Flow'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Voice AI Visualization */}
                <div className="grid md:grid-cols-2 gap-12 mb-20">
                    {/* Voice Microphone Animation */}
                    <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-12 shadow-2xl overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 backdrop-blur-sm"></div>

                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold text-white mb-8 text-center">
                                Voice-First AI
                            </h3>

                            {/* Central Microphone */}
                            <div className="flex justify-center mb-8">
                                <div className="relative">
                                    {/* Pulsing Rings */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-40 h-40 rounded-full border-4 border-white/30 animate-ping"></div>
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center" style={{ animationDelay: '0.5s' }}>
                                        <div className="w-32 h-32 rounded-full border-4 border-white/20 animate-ping"></div>
                                    </div>

                                    {/* Microphone Icon */}
                                    <div className="relative w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-2xl">
                                        <span className="text-6xl">🎤</span>
                                    </div>
                                </div>
                            </div>

                            {/* Waveform */}
                            <div className="flex items-center justify-center gap-1 mb-6">
                                {[...Array(30)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-1.5 bg-white/80 rounded-full animate-wave wave-${i % 6}`}
                                        style={{
                                            animationDelay: `${i * 0.05}s`
                                        }}
                                    ></div>
                                ))}
                            </div>

                            <p className="text-white/90 text-center text-lg">
                                Natural conversations, powered by AI
                            </p>
                        </div>
                    </div>

                    {/* Platform Integrations */}
                    <div className="relative bg-white rounded-3xl p-12 shadow-2xl border border-gray-100">
                        <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                            Connect Everything
                        </h3>

                        {/* Central Hub */}
                        <div className="relative flex items-center justify-center mb-8">
                            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl">
                                <span className="text-5xl">⚡</span>
                            </div>

                            {/* Integration Icons Orbiting */}
                            {integrations.map((integration, index) => {
                                const angle = (index * 360) / integrations.length;
                                const radius = 120;
                                const x = Math.cos((angle * Math.PI) / 180) * radius;
                                const y = Math.sin((angle * Math.PI) / 180) * radius;

                                return (
                                    <div
                                        key={index}
                                        className="absolute transition-all duration-500 hover:scale-125"
                                        style={{
                                            transform: `translate(${x}px, ${y}px)`,
                                            animation: `orbit 10s linear infinite`,
                                            animationDelay: `${index * 0.5}s`
                                        }}
                                    >
                                        <div className={`w-16 h-16 bg-gradient-to-br ${integration.color} rounded-full flex items-center justify-center shadow-lg cursor-pointer group`}>
                                            <span className="text-2xl group-hover:scale-110 transition-transform">
                                                {integration.icon}
                                            </span>
                                        </div>
                                        <p className="text-xs text-center mt-2 font-medium text-gray-700">
                                            {integration.name}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <p className="text-gray-600 text-center mt-32">
                            Seamless integration with your favorite tools
                        </p>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(0.5); }
          50% { transform: scaleY(1.5); }
        }
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(120px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
        }
        .animate-wave {
          animation: wave 1s ease-in-out infinite;
        }
        .wave-0 { height: 24px; }
        .wave-1 { height: 32px; }
        .wave-2 { height: 40px; }
        .wave-3 { height: 28px; }
        .wave-4 { height: 36px; }
        .wave-5 { height: 30px; }
      `}</style>
        </section>
    );
}
