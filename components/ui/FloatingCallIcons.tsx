'use client';

import { useEffect, useState } from 'react';

export default function FloatingCallIcons() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const icons = [
        { emoji: '📞', size: 'text-6xl', top: '10%', left: '5%', delay: '0s', duration: '20s' },
        { emoji: '📱', size: 'text-5xl', top: '60%', left: '10%', delay: '2s', duration: '25s' },
        { emoji: '📡', size: 'text-7xl', top: '30%', right: '8%', delay: '1s', duration: '22s' },
        { emoji: '💬', size: 'text-5xl', top: '70%', right: '15%', delay: '3s', duration: '28s' },
        { emoji: '🔔', size: 'text-4xl', top: '20%', left: '85%', delay: '1.5s', duration: '24s' },
        { emoji: '📞', size: 'text-5xl', top: '85%', left: '70%', delay: '2.5s', duration: '26s' },
        { emoji: '📊', size: 'text-6xl', top: '45%', left: '15%', delay: '0.5s', duration: '23s' },
        { emoji: '🎯', size: 'text-5xl', top: '15%', left: '50%', delay: '3.5s', duration: '27s' },
    ];

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {icons.map((icon, index) => (
                <div
                    key={index}
                    className={`absolute ${icon.size} opacity-0 transition-opacity duration-1000`}
                    style={{
                        top: icon.top,
                        left: icon.left,
                        right: icon.right,
                        animation: `float-3d ${icon.duration} ease-in-out infinite`,
                        animationDelay: icon.delay,
                        opacity: isVisible ? 0.08 : 0,
                        filter: 'blur(1px)',
                    }}
                >
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-400 blur-xl opacity-50"></div>
                        <span className="relative">{icon.emoji}</span>
                    </div>
                </div>
            ))}

            <style jsx>{`
        @keyframes float-3d {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          25% {
            transform: translate3d(30px, -40px, 20px) rotate(5deg) scale(1.1);
          }
          50% {
            transform: translate3d(-20px, -80px, 40px) rotate(-5deg) scale(0.9);
          }
          75% {
            transform: translate3d(-40px, -40px, 20px) rotate(3deg) scale(1.05);
          }
        }
      `}</style>
        </div>
    );
}
