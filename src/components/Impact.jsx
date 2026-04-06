import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

// Animated counter hook
const useCounter = (target, duration = 2000, isActive) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (!isActive) return;
        const num = parseInt(target.replace(/\D/g, ''));
        const step = num / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current = Math.min(current + step, num);
            setCount(Math.floor(current));
            if (current >= num) clearInterval(timer);
        }, 16);
        return () => clearInterval(timer);
    }, [isActive, target]);
    return count;
};

const StatCard = ({ stat, idx, isActive }) => {
    const count = useCounter(stat.num, 1800 + idx * 200, isActive);
    const suffix = stat.num.replace(/[0-9]/g, '');

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isActive ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: idx * 0.18, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
                flex: '1 1 200px',
                textAlign: 'center',
                padding: '50px 30px',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Vertical divider */}
            {idx > 0 && (
                <motion.div
                    initial={{ scaleY: 0 }}
                    animate={isActive ? { scaleY: 1 } : {}}
                    transition={{ delay: idx * 0.18 + 0.3, duration: 0.5 }}
                    style={{
                        position: 'absolute', left: 0, top: '20%', height: '60%',
                        width: '1px',
                        background: 'linear-gradient(to bottom, transparent, rgba(200,169,106,0.4), transparent)',
                        transformOrigin: 'top',
                    }}
                />
            )}

            {/* Icon */}
            <div style={{ fontSize: '2rem', marginBottom: '12px', opacity: 0.8 }}>{stat.icon}</div>

            {/* Animated number */}
            <div style={{
                fontSize: 'clamp(3rem, 6vw, 5rem)',
                fontWeight: 800,
                lineHeight: 1,
                fontFamily: 'Oswald, sans-serif',
                background: 'linear-gradient(135deg, #ffffff 0%, #C8A96A 50%, #ff7eb3 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '12px',
                letterSpacing: '-2px',
                filter: 'drop-shadow(0 0 20px rgba(200,169,106,0.4))',
            }}>
                {count.toLocaleString()}{suffix}
            </div>

            {/* Label */}
            <p style={{
                color: 'rgba(255,255,255,0.55)',
                fontSize: '0.75rem',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                fontWeight: 500,
                lineHeight: 1.5,
                margin: 0,
            }}>
                {stat.label}
            </p>

            {/* Bottom glow line on hover */}
            <motion.div
                whileHover={{ scaleX: 1, opacity: 1 }}
                initial={{ scaleX: 0, opacity: 0 }}
                style={{
                    position: 'absolute', bottom: '20px', left: '50%',
                    transform: 'translateX(-50%)',
                    width: '40px', height: '2px',
                    background: stat.color,
                    boxShadow: `0 0 12px ${stat.color}`,
                    borderRadius: '2px',
                    transition: 'all 0.3s',
                }}
            />
        </motion.div>
    );
};

const Impact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [particles] = useState(() =>
        Array.from({ length: 30 }, () => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 1,
            dur: Math.random() * 10 + 8,
            delay: Math.random() * 5,
        }))
    );

    const stats = [
        { num: '3000+', label: 'Community Members\nImpacted', icon: '🌍', color: '#C8A96A' },
        { num: '50+', label: 'Stakeholders\nEngaged', icon: '🤝', color: '#ff7eb3' },
        { num: '12+', label: 'Heritage Sites\nResearched', icon: '🏛️', color: '#7B61FF' },
        { num: '150+', label: 'Students\nMentored', icon: '🎓', color: '#00C8A9' },
    ];

    return (
        <section
            id="impact"
            ref={ref}
            style={{
                position: 'relative',
                padding: '0',
                overflow: 'hidden',
                minHeight: '480px',
                display: 'flex',
                alignItems: 'center',
            }}
        >
            {/* ── Cinematic Background ──────────────────────── */}
            {/* Deep gradient base */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, #060212 0%, #0d0522 30%, #12062a 60%, #07030f 100%)',
            }} />

            {/* Animated color sweeps — "film projector" feel */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse 80% 60% at 20% 50%, rgba(120,60,200,0.25) 0%, transparent 60%)',
                animation: 'sweep-left 8s ease-in-out infinite alternate',
            }} />
            <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(200,100,60,0.15) 0%, transparent 60%)',
                animation: 'sweep-right 10s ease-in-out infinite alternate',
            }} />
            <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse 50% 40% at 50% 100%, rgba(200,169,106,0.1) 0%, transparent 70%)',
            }} />

            {/* Film grain overlay */}
            <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
                opacity: 0.5,
                pointerEvents: 'none',
            }} />

            {/* Horizontal scanlines */}
            <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
                pointerEvents: 'none',
            }} />

            {/* Moving light beam — cinema projector effect */}
            <div style={{
                position: 'absolute',
                top: 0, left: '-20%',
                width: '60%', height: '100%',
                background: 'linear-gradient(90deg, transparent 0%, rgba(200,169,106,0.04) 40%, rgba(200,169,106,0.08) 50%, rgba(200,169,106,0.04) 60%, transparent 100%)',
                animation: 'beam-sweep 7s ease-in-out infinite',
                pointerEvents: 'none',
            }} />

            {/* Floating particles */}
            {particles.map((p, i) => (
                <div key={i} style={{
                    position: 'absolute',
                    left: p.x + '%',
                    top: p.y + '%',
                    width: p.size + 'px',
                    height: p.size + 'px',
                    borderRadius: '50%',
                    background: i % 3 === 0 ? 'rgba(200,169,106,0.6)' : i % 3 === 1 ? 'rgba(255,126,179,0.4)' : 'rgba(123,97,255,0.4)',
                    animation: `float-up ${p.dur}s ${p.delay}s ease-in-out infinite`,
                    pointerEvents: 'none',
                }} />
            ))}

            {/* Top & bottom border glow lines */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: '1px',
                background: 'linear-gradient(90deg, transparent 0%, rgba(200,169,106,0.5) 30%, rgba(255,126,179,0.5) 70%, transparent 100%)',
            }} />
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                height: '1px',
                background: 'linear-gradient(90deg, transparent 0%, rgba(200,169,106,0.5) 30%, rgba(255,126,179,0.5) 70%, transparent 100%)',
            }} />

            {/* ── Content ───────────────────────────────────── */}
            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: '1200px', margin: '0 auto',
                width: '100%', padding: '20px 5%',
            }}>
                {/* Section label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '20px' }}
                >
                    <span style={{
                        fontSize: '0.7rem', letterSpacing: '5px', textTransform: 'uppercase',
                        color: 'rgba(200,169,106,0.7)', fontFamily: 'Outfit, sans-serif',
                    }}>
                        ✦ Measurable Impact ✦
                    </span>
                </motion.div>

                {/* Stats row */}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch' }}>
                    {stats.map((stat, idx) => (
                        <StatCard key={idx} stat={stat} idx={idx} isActive={isInView} />
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes sweep-left {
                    from { transform: translateX(0) scale(1); }
                    to   { transform: translateX(10%) scale(1.2); }
                }
                @keyframes sweep-right {
                    from { transform: translateX(0) scale(1); }
                    to   { transform: translateX(-10%) scale(1.1); }
                }
                @keyframes beam-sweep {
                    0%   { transform: translateX(0); opacity: 0; }
                    20%  { opacity: 1; }
                    80%  { opacity: 1; }
                    100% { transform: translateX(220%); opacity: 0; }
                }
                @keyframes float-up {
                    0%   { transform: translateY(0px) scale(1); opacity: 0; }
                    10%  { opacity: 1; }
                    90%  { opacity: 0.6; }
                    100% { transform: translateY(-80px) scale(0.5); opacity: 0; }
                }
            `}</style>
        </section>
    );
};

export default Impact;
