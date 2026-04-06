import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 1000], [0, 300]);

    return (
        <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            {/* Animated Orbs Background */}
            <motion.div
                style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    zIndex: -2,
                    overflow: 'hidden',
                    y
                }}
            >
                <div className="orb orb-1"></div>
                <div className="orb orb-2"></div>
                <div className="orb orb-3"></div>
            </motion.div>

            {/* Main Content Layout */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '90%', maxWidth: '1200px', flexWrap: 'wrap', gap: '20px', paddingTop: '100px' }}>

                {/* Left Text Card */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="glass-card"
                    style={{ flex: '1 1 450px', padding: '50px 40px', position: 'relative', background: 'rgba(15, 8, 25, 0.7)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(20px)' }}>

                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        style={{ height: '3px', width: '50px', background: 'var(--accent)', marginBottom: '20px', transformOrigin: 'left' }}
                    />

                    <h1 style={{ fontSize: 'clamp(3.5rem, 6vw, 5.5rem)', lineHeight: 1.1, marginTop: '10px', marginBottom: '20px', fontWeight: 700 }}>
                        <span style={{ display: 'inline-flex' }}>
                            {"HEY!".split("").map((char, index) => (
                                <motion.span
                                    key={index}
                                    className="crazy-text"
                                    initial={{ opacity: 0, y: 80, rotateX: 90, scale: 0.5 }}
                                    animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                                    transition={{
                                        type: "spring",
                                        damping: 10,
                                        stiffness: 150,
                                        delay: index * 0.1 + 0.3
                                    }}
                                >
                                    {char}
                                </motion.span>
                            ))}
                        </span> <br />
                        I'm Shomaila,
                    </h1>

                    <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', maxWidth: '500px', margin: '0 0 40px 0', fontWeight: 300, lineHeight: 1.6 }}>
                        A policy researcher and development strategist advancing inclusive education, cultural dialogue, and sustainable development.
                    </p>

                    <a href="#projects" style={{ padding: '15px 35px', background: 'var(--accent)', color: 'var(--primary)', borderRadius: '30px', fontWeight: 600, fontSize: '1rem', transition: 'transform 0.3s ease, background 0.3s ease', display: 'inline-block', boxShadow: '0 4px 15px rgba(255,162,217,0.3)' }} className="hover-scale">
                        Explore Work
                    </a>
                </motion.div>

                {/* Right Illustration */}
                <motion.div
                    initial={{ opacity: 0, x: 50, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                    style={{
                        flex: '1 1 450px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'flex-end',
                        mixBlendMode: 'screen' /* Fixing the Stacking Context blend mode issue */
                    }}>

                    <img
                        src="/shomaila_illustration.png"
                        alt="Dr. Shomaila Mumtaz"
                        style={{
                            width: '100%',
                            maxWidth: '550px',
                            objectFit: 'contain',
                            filter: 'contrast(1.4) saturate(1.5) brightness(1.15) drop-shadow(0 0 40px rgba(255, 162, 217, 0.5))'
                        }}
                    />
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
