import React from 'react';
import { motion } from 'framer-motion';

const Logo = () => {
    return (
        <motion.div
            style={{ display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', textDecoration: 'none' }}
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 300 }}
        >
            {/* Circular Icon Mark — SVG */}
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Outer circle, gold stroke */}
                <circle
                    cx="22" cy="22" r="20"
                    stroke="url(#logo-ring-grad)"
                    strokeWidth="1.8"
                    fill="rgba(255,255,255,0.04)"
                />
                {/* Stylized SM / wave path */}
                <path
                    d="M10 24 L14 18 L18 24 L22 17 L26 24 L30 18 L34 24"
                    stroke="url(#logo-wave-grad)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                />
                {/* Subtle inner glow dot */}
                <circle cx="22" cy="22" r="2" fill="rgba(200,169,106,0.5)" />
                <defs>
                    <linearGradient id="logo-ring-grad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#C8A96A" />
                        <stop offset="100%" stopColor="#ff7eb3" />
                    </linearGradient>
                    <linearGradient id="logo-wave-grad" x1="8" y1="17" x2="36" y2="25" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#C8A96A" />
                        <stop offset="100%" stopColor="#ff7eb3" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Text — Signature + Tagline */}
            <div style={{ display: 'flex', flexDirection: 'column', pointerEvents: 'none', lineHeight: 1 }}>
                {/* Signature-style name */}
                <span style={{
                    fontFamily: "'Dancing Script', 'Brush Script MT', cursive",
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    background: 'linear-gradient(90deg, #ffffff, #C8A96A)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '0.5px',
                    lineHeight: 1.1,
                }}>
                    Dr. Shomaila Mumtaz
                </span>
                {/* Tagline */}
                <span style={{
                    fontSize: '0.52rem',
                    letterSpacing: '2.5px',
                    color: 'rgba(200,169,106,0.7)',
                    textTransform: 'uppercase',
                    marginTop: '3px',
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: 500,
                }}>
                    Research • Insight • Impact
                </span>
            </div>
        </motion.div>
    );
};

export default Logo;
