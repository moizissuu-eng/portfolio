import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const highlights = [
    { icon: '🎓', tag: 'Education Reform', desc: 'Shaping inclusive national curricula and Islamic studies pedagogy.' },
    { icon: '🕊️', tag: 'Interfaith Dialogue', desc: 'Building bridges across religious communities in Pakistan and globally.' },
    { icon: '🏛️', tag: 'Cultural Heritage', desc: 'Researching and preserving Gandhara civilization and multicultural identity.' },
    { icon: '⚖️', tag: 'Policy Strategy', desc: 'Translating academic research into actionable public policy frameworks.' },
];

const About = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    // Very subtle parallax on the bg
    const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0]);

    return (
        <section
            id="about"
            ref={sectionRef}
            style={{
                position: 'relative',
                padding: '140px 5%',
                minHeight: '100vh',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
            }}
        >
            {/* ── Parallax pink-waves background ──────────── */}
            <motion.div
                style={{
                    position: 'absolute', inset: '-10%',
                    backgroundImage: 'url(/waves_bg.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    y: bgY,
                    scale: bgScale,
                    willChange: 'transform',
                }}
            />

            {/* Strong dark overlay so dark text/content stays readable */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(160deg, rgba(6,2,18,0.88) 0%, rgba(15,5,35,0.82) 50%, rgba(6,2,18,0.9) 100%)',
            }} />

            {/* Subtle pink-tinted ambient bloom */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(ellipse 70% 50% at 85% 30%, rgba(255,126,179,0.08) 0%, transparent 60%)',
                pointerEvents: 'none',
            }} />

            {/* Watermark large text */}
            <div style={{
                position: 'absolute', top: '80px', left: '-2%',
                fontSize: 'clamp(6rem, 14vw, 14rem)',
                fontWeight: 900, lineHeight: 1,
                color: 'rgba(255,255,255,0.025)',
                fontFamily: 'Oswald, sans-serif',
                letterSpacing: '-4px',
                userSelect: 'none', pointerEvents: 'none',
            }}>
                ABOUT
            </div>

            {/* ── Content ──────────────────────────────────── */}
            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: '1200px', margin: '0 auto', width: '100%',
            }}>

                {/* Top label */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        color: 'rgba(255,126,179,0.7)', letterSpacing: '5px',
                        fontSize: '0.72rem', textTransform: 'uppercase',
                        marginBottom: '20px', fontFamily: 'Outfit, sans-serif',
                    }}
                >
                    ✦ Who I Am ✦
                </motion.p>

                {/* Main split layout */}
                <div style={{
                    display: 'flex', gap: '64px',
                    alignItems: 'flex-start', flexWrap: 'wrap',
                }}>

                    {/* Left — story card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        style={{ flex: '1 1 380px' }}
                    >
                        <div style={{
                            padding: '48px',
                            borderRadius: '24px',
                            background: 'rgba(255,255,255,0.04)',
                            backdropFilter: 'blur(24px)',
                            WebkitBackdropFilter: 'blur(24px)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)',
                            position: 'relative', overflow: 'hidden',
                        }}>
                            {/* Top edge accent */}
                            <div style={{
                                position: 'absolute', top: 0, left: '40px', right: '40px',
                                height: '1px',
                                background: 'linear-gradient(90deg, transparent, rgba(255,126,179,0.5), transparent)',
                            }} />

                            <h2 style={{
                                fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
                                fontWeight: 800, lineHeight: 1.1,
                                marginBottom: '24px', margin: '0 0 24px',
                                fontFamily: 'Oswald, sans-serif',
                            }}>
                                The{' '}
                                <span style={{
                                    background: 'linear-gradient(90deg, #ff7eb3, #C8A96A)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}>
                                    Vision
                                </span>
                            </h2>

                            <p style={{
                                fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)',
                                lineHeight: 1.85, fontWeight: 300, marginBottom: '18px',
                            }}>
                                With over two decades of experience across public policy, education reform, and community engagement, I bridge the gap between grassroots advocacy and top-tier strategic development.
                            </p>
                            <p style={{
                                fontSize: '1rem', color: 'rgba(255,255,255,0.45)',
                                lineHeight: 1.85, fontWeight: 300, margin: 0,
                            }}>
                                My work spans cultural heritage preservation, interfaith dialogue, and institutional research — consistently fostering inclusive ecosystems on a global scale.
                            </p>

                            {/* Divider */}
                            <motion.div
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.6, duration: 0.7 }}
                                style={{
                                    height: '1px', margin: '32px 0',
                                    background: 'linear-gradient(90deg, rgba(255,126,179,0.3), rgba(200,169,106,0.3), transparent)',
                                    transformOrigin: 'left',
                                }}
                            />

                            {/* CTA */}
                            <motion.a
                                href="#experience"
                                whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(255,126,179,0.3)' }}
                                whileTap={{ scale: 0.97 }}
                                style={{
                                    display: 'inline-block',
                                    padding: '12px 28px',
                                    borderRadius: '30px',
                                    border: '1px solid rgba(255,126,179,0.5)',
                                    color: 'rgba(255,126,179,0.9)',
                                    fontSize: '0.78rem',
                                    letterSpacing: '2px',
                                    textTransform: 'uppercase',
                                    cursor: 'pointer',
                                    textDecoration: 'none',
                                    transition: 'all 0.3s',
                                }}
                            >
                                View Experience →
                            </motion.a>
                        </div>
                    </motion.div>

                    {/* Right — highlight cards grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            flex: '1 1 340px',
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '16px',
                            paddingTop: '12px',
                        }}
                    >
                        {highlights.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + idx * 0.1, duration: 0.6 }}
                                whileHover={{ y: -5, scale: 1.02 }}
                                style={{
                                    padding: '28px 22px',
                                    borderRadius: '18px',
                                    background: 'rgba(255,255,255,0.04)',
                                    backdropFilter: 'blur(16px)',
                                    WebkitBackdropFilter: 'blur(16px)',
                                    border: '1px solid rgba(255,255,255,0.07)',
                                    boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
                                    cursor: 'default',
                                    position: 'relative', overflow: 'hidden',
                                    transition: 'box-shadow 0.3s',
                                }}
                            >
                                {/* Top micro-accent bar */}
                                <div style={{
                                    position: 'absolute', top: 0, left: 0, right: 0,
                                    height: '2px',
                                    background: idx % 2 === 0
                                        ? 'linear-gradient(90deg, rgba(255,126,179,0.7), transparent)'
                                        : 'linear-gradient(90deg, rgba(200,169,106,0.7), transparent)',
                                }} />

                                <div style={{ fontSize: '1.8rem', marginBottom: '10px' }}>{item.icon}</div>
                                <h4 style={{
                                    fontSize: '0.95rem', fontWeight: 700,
                                    color: 'white', margin: '0 0 8px',
                                    fontFamily: 'Outfit, sans-serif',
                                }}>
                                    {item.tag}
                                </h4>
                                <p style={{
                                    fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)',
                                    lineHeight: 1.6, margin: 0,
                                }}>
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
