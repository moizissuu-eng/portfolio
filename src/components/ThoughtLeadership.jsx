import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const visionPillars = [
    {
        icon: '🕌',
        title: 'Interfaith Unity',
        desc: 'Championing dialogue frameworks that bridge religious communities across Pakistan and beyond.'
    },
    {
        icon: '📖',
        title: 'Education Reform',
        desc: 'Shaping inclusive curricula for the Single National Curriculum and higher-education policy.'
    },
    {
        icon: '⚖️',
        title: 'Social Justice',
        desc: 'Advocating for equity in family law — combating dowry, exchange marriage, and gender disparity.'
    },
    {
        icon: '🌿',
        title: 'Heritage Preservation',
        desc: 'Protecting Gandhara civilization and multicultural identity for future generations.'
    },
];

const ThoughtLeadership = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });

    // Parallax transforms for bg image layers
    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
    const overlayO = useTransform(scrollYProgress, [0, 0.4, 1], [0.75, 0.55, 0.8]);

    return (
        <section
            ref={sectionRef}
            id="thought-leadership"
            style={{
                position: 'relative',
                padding: '160px 5%',
                minHeight: '90vh',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
            }}
        >
            {/* ─── Parallax Background Image ──────────────── */}
            <motion.div
                style={{
                    position: 'absolute', inset: '-10%',
                    backgroundImage: 'url(/holo_bg.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    y: bgY,
                    scale: bgScale,
                    willChange: 'transform',
                }}
            />

            {/* Dark overlay with gradient blend */}
            <motion.div
                style={{
                    position: 'absolute', inset: 0,
                    opacity: overlayO,
                    background: 'linear-gradient(135deg, rgba(6,2,18,0.9) 0%, rgba(20,5,50,0.7) 40%, rgba(6,2,18,0.88) 100%)',
                }}
            />

            {/* Frosted glass tint streaks */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(45deg, rgba(200,169,106,0.06) 0%, transparent 40%, rgba(255,126,179,0.06) 100%)',
                pointerEvents: 'none',
            }} />

            {/* Horizontal scan line (subtle) */}
            <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)',
                pointerEvents: 'none',
            }} />

            {/* Corner accent glows */}
            <div style={{
                position: 'absolute', bottom: '-80px', right: '-80px',
                width: '400px', height: '400px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(200,169,106,0.18), transparent 70%)',
                pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute', top: '-80px', left: '-80px',
                width: '350px', height: '350px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(123,97,255,0.18), transparent 70%)',
                pointerEvents: 'none',
            }} />

            {/* ─── Content ────────────────────────────────── */}
            <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    style={{ textAlign: 'center', marginBottom: '80px' }}
                >
                    <p style={{
                        color: 'rgba(200,169,106,0.8)', letterSpacing: '5px',
                        fontSize: '0.72rem', textTransform: 'uppercase',
                        marginBottom: '18px', fontFamily: 'Outfit, sans-serif'
                    }}>
                        ✦ Philosophy & Vision ✦
                    </p>
                    <h2 style={{
                        fontSize: 'clamp(2.8rem, 5.5vw, 5rem)',
                        fontWeight: 800, lineHeight: 0.95, margin: 0,
                        fontFamily: 'Oswald, sans-serif', letterSpacing: '-1px',
                    }}>
                        THOUGHT{' '}
                        <span style={{
                            background: 'linear-gradient(90deg, #C8A96A, #ff7eb3, #7B61FF)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>
                            LEADERSHIP
                        </span>
                    </h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        style={{
                            width: '120px', height: '2px', margin: '24px auto 0',
                            background: 'linear-gradient(90deg, #C8A96A, #ff7eb3)',
                            borderRadius: '2px',
                            transformOrigin: 'center',
                        }}
                    />
                    <p style={{
                        color: 'rgba(255,255,255,0.5)', marginTop: '24px',
                        fontSize: '1rem', maxWidth: '560px', margin: '20px auto 0', lineHeight: 1.7
                    }}>
                        A commitment to research-driven action — building a more just, informed, and pluralistic society.
                    </p>
                </motion.div>

                {/* Vision pillar cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '24px',
                }}>
                    {visionPillars.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            style={{
                                padding: '40px 30px',
                                borderRadius: '20px',
                                background: 'rgba(255,255,255,0.04)',
                                backdropFilter: 'blur(20px)',
                                WebkitBackdropFilter: 'blur(20px)',
                                border: '1px solid rgba(255,255,255,0.08)',
                                boxShadow: '0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
                                cursor: 'default',
                                transition: 'box-shadow 0.3s',
                                position: 'relative',
                                overflow: 'hidden',
                            }}
                        >
                            {/* Card sheen on hover */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                style={{
                                    position: 'absolute', inset: 0,
                                    background: 'linear-gradient(135deg, rgba(200,169,106,0.08) 0%, transparent 60%)',
                                    borderRadius: '20px',
                                    pointerEvents: 'none',
                                    transition: 'opacity 0.3s',
                                }}
                            />

                            {/* Top accent line */}
                            <div style={{
                                position: 'absolute', top: 0, left: '30px', right: '30px',
                                height: '1px',
                                background: 'linear-gradient(90deg, transparent, rgba(200,169,106,0.5), transparent)',
                            }} />

                            <div style={{ fontSize: '2.4rem', marginBottom: '20px' }}>{p.icon}</div>
                            <h3 style={{
                                fontSize: '1.25rem', fontWeight: 700,
                                color: 'white', marginBottom: '12px', margin: '0 0 12px',
                                fontFamily: 'Outfit, sans-serif',
                            }}>
                                {p.title}
                            </h3>
                            <p style={{
                                color: 'rgba(255,255,255,0.5)',
                                fontSize: '0.9rem', lineHeight: 1.65, margin: 0
                            }}>
                                {p.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom quote */}
                <motion.blockquote
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.9 }}
                    style={{
                        textAlign: 'center', marginTop: '70px',
                        padding: '30px 40px',
                        borderRadius: '16px',
                        background: 'rgba(200,169,106,0.06)',
                        border: '1px solid rgba(200,169,106,0.2)',
                        backdropFilter: 'blur(10px)',
                        maxWidth: '700px', marginLeft: 'auto', marginRight: 'auto',
                    }}
                >
                    <p style={{
                        fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                        fontStyle: 'italic',
                        color: 'rgba(255,255,255,0.75)',
                        lineHeight: 1.7, margin: 0,
                    }}>
                        "True scholarship serves humanity —{' '}
                        <span style={{ color: '#C8A96A', fontStyle: 'normal', fontWeight: 600 }}>
                            bridging knowledge and action
                        </span>{' '}
                        for a more just world."
                    </p>
                    <p style={{ color: 'rgba(200,169,106,0.6)', fontSize: '0.75rem', letterSpacing: '3px', marginTop: '16px', textTransform: 'uppercase' }}>
                        — Dr. Shomaila Mumtaz
                    </p>
                </motion.blockquote>
            </div>
        </section>
    );
};

export default ThoughtLeadership;
