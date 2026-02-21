'use client';

import { useEffect, useState } from 'react';

export default function AnimatedConversation() {
    const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
    const [isPlaying, setIsPlaying] = useState(true);

    const conversations = [
        {
            type: 'user',
            text: 'I want to reschedule my appointment from Chicago to New York.',
            avatar: '👤',
            hasWaveform: true
        },
        {
            type: 'ai',
            text: 'I can help you with that! Let me check available slots for New York.',
            avatar: '🤖',
            hasWaveform: false
        },
        {
            type: 'ai',
            text: 'I found 3 available slots next week. Would you prefer morning or afternoon?',
            avatar: '🤖',
            hasWaveform: false
        },
        {
            type: 'user',
            text: 'Morning would be perfect, around 10 AM.',
            avatar: '👤',
            hasWaveform: true
        },
        {
            type: 'ai',
            text: 'Great! I\'ve rescheduled your appointment for Tuesday, 10:00 AM in New York. Confirmation sent to your email.',
            avatar: '🤖',
            hasWaveform: false
        }
    ];

    useEffect(() => {
        if (!isPlaying) return;

        const timer = setInterval(() => {
            setVisibleMessages(prev => {
                if (prev.length < conversations.length) {
                    return [...prev, prev.length];
                }
                // Reset and replay
                return [0];
            });
        }, 2000);

        return () => clearInterval(timer);
    }, [isPlaying, conversations.length]);

    return (
        <section className="relative py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 right-20 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl animate-pulse-slow-delayed"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        AI Voice Conversations in Action
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Watch how LeadVox AI handles natural voice conversations with your leads
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Conversation Demo */}
                    <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                        <div className="space-y-4 max-h-[500px] overflow-y-auto">
                            {conversations.map((message, index) => (
                                <div
                                    key={index}
                                    className={`flex gap-3 transition-all duration-500 ${visibleMessages.includes(index)
                                        ? 'opacity-100 translate-y-0'
                                        : 'opacity-0 translate-y-4'
                                        } ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                                >
                                    {/* Avatar */}
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${message.type === 'user'
                                        ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                                        : 'bg-gradient-to-br from-purple-500 to-blue-500'
                                        } shadow-lg`}>
                                        {message.avatar}
                                    </div>

                                    {/* Message Bubble */}
                                    <div className={`flex-1 max-w-[80%]`}>
                                        <div className={`rounded-2xl p-4 ${message.type === 'user'
                                            ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white ml-auto'
                                            : 'bg-gray-100 text-gray-800'
                                            } shadow-md`}>
                                            {/* Voice Waveform for user messages */}
                                            {message.hasWaveform && visibleMessages.includes(index) && (
                                                <div className="flex items-center gap-1 mb-2">
                                                    {[...Array(20)].map((_, i) => (
                                                        <div
                                                            key={i}
                                                            className={`w-1 bg-white/60 rounded-full animate-wave wave-${i % 5}`}
                                                            style={{
                                                                animationDelay: `${i * 0.05}s`
                                                            }}
                                                        ></div>
                                                    ))}
                                                </div>
                                            )}
                                            <p className="text-sm leading-relaxed">{message.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Play/Pause Control */}
                        <div className="mt-6 flex justify-center">
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                            >
                                {isPlaying ? '⏸ Pause' : '▶ Play'}
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Features */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:border-blue-500 transition-all duration-300">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-2xl mb-4">
                                🎤
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Natural Voice AI</h3>
                            <p className="text-gray-600">
                                Human-like conversations that understand context and intent
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:border-blue-500 transition-all duration-300">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-2xl mb-4">
                                ⚡
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Real-time Processing</h3>
                            <p className="text-gray-600">
                                Instant responses with zero lag for seamless conversations
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:border-blue-500 transition-all duration-300">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-2xl mb-4">
                                🎯
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Lead Qualification</h3>
                            <p className="text-gray-600">
                                Automatically qualify leads and schedule appointments
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.5); }
        }
        .animate-wave {
          animation: wave 1s ease-in-out infinite;
        }
        .wave-0 { height: 12px; }
        .wave-1 { height: 16px; }
        .wave-2 { height: 20px; }
        .wave-3 { height: 14px; }
        .wave-4 { height: 18px; }
      `}</style>
        </section>
    );
}
