import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const locations = [
    {
        name: 'Pakistan',
        flag: '🇵🇰',
        description: 'Leading National Policy Frameworks and Gandhara Heritage research projects. Home base of academic and policy work.',
        color: '#00C853',
        lat: 30,
        lon: 70,
    },
    {
        name: 'Nepal',
        flag: '🇳🇵',
        description: 'Spearheading University of Notre Dame cross-cultural workshops on interfaith harmony and regional cooperation.',
        color: '#FF6B35',
        lat: 28,
        lon: 84,
    },
    {
        name: 'Qatar',
        flag: '🇶🇦',
        description: 'Guiding academic discourse at Hamad Bin Khalifa University Seminars on interfaith dialogue and Islamic studies.',
        color: '#C8A96A',
        lat: 25,
        lon: 51,
    },
    {
        name: 'United Kingdom',
        flag: '🇬🇧',
        description: 'Representing Pakistan at international academic forums on Muslim diaspora studies and multiculturalism.',
        color: '#7B61FF',
        lat: 52,
        lon: -1,
    },
    {
        name: 'New Zealand',
        flag: '🇳🇿',
        description: 'Published research on New Zealand Muslim communities and multiculturalism policy frameworks.',
        color: '#00B4D8',
        lat: -41,
        lon: 174,
    },
];

// Convert lat/lon to 3D sphere position on a circle
const toCirclePos = (lat, lon, radius) => {
    const latRad = (lat * Math.PI) / 180;
    const lonRad = (lon * Math.PI) / 180;
    const x = radius * Math.cos(latRad) * Math.cos(lonRad);
    const y = -radius * Math.sin(latRad);
    return { x, y };
};

const Globe = ({ activeIndex, onPinClick }) => {
    const [rotation, setRotation] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const animRef = useRef();
    const startRef = useRef(Date.now());

    useEffect(() => {
        const animate = () => {
            if (!isPaused) {
                const elapsed = (Date.now() - startRef.current) / 1000;
                setRotation((elapsed * 12) % 360);
            }
            animRef.current = requestAnimationFrame(animate);
        };
        animRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animRef.current);
    }, [isPaused]);

    useEffect(() => {
        if (activeIndex !== null) {
            setIsPaused(true);
        } else {
            setIsPaused(false);
            startRef.current = Date.now() - (rotation / 12) * 1000;
        }
    }, [activeIndex]);

    const radius = 150;
    const meridians = [0, 30, 60, 90, 120, 150];
    const parallels = [-60, -30, 0, 30, 60];

    return (
        <div
            style={{
                position: 'relative',
                width: '340px',
                height: '340px',
                flexShrink: 0,
            }}
        >
            {/* Outer glow rings */}
            <div style={{
                position: 'absolute', inset: '-30px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(200,169,106,0.12) 0%, transparent 70%)',
                animation: 'pulse-ring 3s ease-in-out infinite',
            }} />
            <div style={{
                position: 'absolute', inset: '-15px', borderRadius: '50%',
                border: '1px solid rgba(200,169,106,0.2)',
                animation: 'spin-slow 20s linear infinite',
            }} />

            {/* Globe SVG */}
            <svg
                width="340" height="340"
                viewBox="-170 -170 340 340"
                style={{ overflow: 'visible' }}
            >
                <defs>
                    <radialGradient id="globe-grad" cx="35%" cy="35%">
                        <stop offset="0%" stopColor="rgba(100,80,160,0.5)" />
                        <stop offset="60%" stopColor="rgba(20,10,40,0.9)" />
                        <stop offset="100%" stopColor="rgba(10,5,20,1)" />
                    </radialGradient>
                    <radialGradient id="sheen" cx="30%" cy="25%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </radialGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <clipPath id="globe-clip">
                        <circle r={radius} />
                    </clipPath>
                </defs>

                {/* Base sphere */}
                <circle r={radius} fill="url(#globe-grad)" />
                <circle r={radius} fill="url(#sheen)" />

                {/* Grid lines clipped to sphere */}
                <g clipPath="url(#globe-clip)" style={{ transform: `rotate(${rotation}deg)` }}>
                    {meridians.map((m) => (
                        <ellipse
                            key={m}
                            cx={0} cy={0}
                            rx={Math.cos((m * Math.PI) / 180) * radius}
                            ry={radius}
                            fill="none"
                            stroke="rgba(200,169,106,0.18)"
                            strokeWidth="0.8"
                        />
                    ))}
                    {parallels.map((p) => {
                        const pr = Math.cos((p * Math.PI) / 180) * radius;
                        const py = -Math.sin((p * Math.PI) / 180) * radius;
                        return (
                            <ellipse
                                key={p}
                                cx={0} cy={py}
                                rx={pr}
                                ry={pr * 0.28}
                                fill="none"
                                stroke="rgba(200,169,106,0.15)"
                                strokeWidth="0.8"
                            />
                        );
                    })}
                    {/* Equator highlight */}
                    <ellipse cx={0} cy={0} rx={radius} ry={radius * 0.28} fill="none" stroke="rgba(200,169,106,0.35)" strokeWidth="1.2" />
                </g>

                {/* Location pins (not rotated — overlay) */}
                {locations.map((loc, i) => {
                    const pos = toCirclePos(loc.lat, (loc.lon + rotation) % 360, radius * 0.88);
                    const isActive = activeIndex === i;
                    const isVisible = pos.x > -radius * 0.5;
                    if (!isVisible) return null;
                    return (
                        <g
                            key={loc.name}
                            style={{ cursor: 'pointer' }}
                            onClick={() => onPinClick(i)}
                            filter="url(#glow)"
                        >
                            {isActive && (
                                <circle cx={pos.x} cy={pos.y} r={18} fill={loc.color} opacity={0.18} />
                            )}
                            <circle
                                cx={pos.x} cy={pos.y} r={isActive ? 8 : 5}
                                fill={loc.color}
                                opacity={0.9}
                                style={{ transition: 'r 0.3s' }}
                            />
                            <circle
                                cx={pos.x} cy={pos.y} r={isActive ? 14 : 9}
                                fill="none"
                                stroke={loc.color}
                                strokeWidth={isActive ? 2 : 1}
                                opacity={0.5}
                                style={{ transition: 'all 0.3s' }}
                            />
                            <text
                                x={pos.x + 14} y={pos.y + 4}
                                fill="white"
                                fontSize={isActive ? "12" : "10"}
                                fontFamily="Outfit, sans-serif"
                                fontWeight={isActive ? "700" : "400"}
                                opacity={0.9}
                            >
                                {loc.flag}
                            </text>
                        </g>
                    );
                })}

                {/* Sphere edge highlight */}
                <circle r={radius} fill="none" stroke="rgba(200,169,106,0.3)" strokeWidth="1.5" />
            </svg>
        </div>
    );
};

const MapSection = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const handlePinClick = (i) => {
        setActiveIndex(activeIndex === i ? null : i);
    };

    return (
        <section style={{
            padding: '120px 5%',
            minHeight: '100vh',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
        }}>
            {/* Deep space background */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse at 30% 40%, rgba(60,20,120,0.4) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(200,100,50,0.1) 0%, transparent 50%)',
                zIndex: 0,
            }} />
            {/* Star field */}
            {Array.from({ length: 60 }).map((_, i) => (
                <div key={i} style={{
                    position: 'absolute',
                    width: Math.random() * 2 + 1 + 'px',
                    height: Math.random() * 2 + 1 + 'px',
                    borderRadius: '50%',
                    background: 'white',
                    top: Math.random() * 100 + '%',
                    left: Math.random() * 100 + '%',
                    opacity: Math.random() * 0.6 + 0.2,
                    animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
                    animationDelay: Math.random() * 3 + 's',
                    zIndex: 0,
                }} />
            ))}

            <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{ textAlign: 'center', marginBottom: '80px' }}
                >
                    <p style={{ color: 'var(--accent)', letterSpacing: '4px', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '16px' }}>
                        ✦ International Presence
                    </p>
                    <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1, margin: 0 }}>
                        GLOBAL <span className="text-accent">EXPOSURE</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '16px', fontSize: '1.05rem' }}>
                        Mapping influence, research, and cross-cultural dialogue across continents.
                    </p>
                </motion.div>

                {/* Main content: Globe + Cards */}
                <div style={{
                    display: 'flex',
                    gap: '60px',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                }}>
                    {/* Globe */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                    >
                        <Globe activeIndex={activeIndex} onPinClick={handlePinClick} />
                        <p style={{
                            textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.78rem',
                            marginTop: '16px', letterSpacing: '2px', textTransform: 'uppercase'
                        }}>
                            Click a pin to explore
                        </p>
                    </motion.div>

                    {/* Location cards list */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, minWidth: '280px', maxWidth: '500px' }}>
                        {locations.map((loc, i) => (
                            <motion.div
                                key={loc.name}
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                onClick={() => handlePinClick(i)}
                                style={{
                                    padding: '20px 24px',
                                    borderRadius: '16px',
                                    cursor: 'pointer',
                                    border: `1px solid ${activeIndex === i ? loc.color : 'rgba(255,255,255,0.08)'}`,
                                    background: activeIndex === i
                                        ? `linear-gradient(135deg, ${loc.color}22, rgba(0,0,0,0.4))`
                                        : 'rgba(255,255,255,0.04)',
                                    boxShadow: activeIndex === i ? `0 0 30px ${loc.color}33` : 'none',
                                    transition: 'all 0.35s ease',
                                    display: 'flex',
                                    gap: '16px',
                                    alignItems: 'flex-start',
                                }}
                            >
                                <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>{loc.flag}</span>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                                        <div style={{
                                            width: '8px', height: '8px', borderRadius: '50%',
                                            background: loc.color,
                                            boxShadow: `0 0 8px ${loc.color}`,
                                        }} />
                                        <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: 'white' }}>
                                            {loc.name}
                                        </h3>
                                    </div>
                                    <AnimatePresence>
                                        {activeIndex === i && (
                                            <motion.p
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, overflow: 'hidden' }}
                                            >
                                                {loc.description}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                    {activeIndex !== i && (
                                        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                            Click to expand →
                                        </p>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes spin-slow {
                    to { transform: rotate(360deg); }
                }
                @keyframes pulse-ring {
                    0%, 100% { opacity: 0.5; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.05); }
                }
                @keyframes twinkle {
                    0%, 100% { opacity: 0.2; }
                    50% { opacity: 0.9; }
                }
            `}</style>
        </section>
    );
};

export default MapSection;
