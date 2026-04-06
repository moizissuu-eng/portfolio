import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Experience = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

    const experiences = [
        {
            title: "Senior Research Officer",
            org: "PICSS",
            year: "2025 - Present",
            desc: "Organize roundtable conferences & guest lectures on national issues. Conduct policy analysis and draft research proceedings to shape informed discussions on Pakistan’s security challenges."
        },
        {
            title: "Community Engagement",
            org: "PPAF Project",
            year: "2025",
            desc: "Led Gandhara Heritage Ecotourism project. Conducted research at 12 sites, advised 50+ stakeholders, and advocated policy integration for cultural preservation."
        },
        {
            title: "Lecturer (Islamic Studies)",
            org: "Govt. College for Women",
            year: "2024",
            desc: "Delivered student-centered lectures to 150+ students. Assisted in curriculum mentoring and academic development of female students."
        },
        {
            title: "Research Fellow",
            org: "NUML, Islamabad",
            year: "2022 - 2023",
            desc: "Conducted academic research in Islamic and cultural studies, producing a fellowship report, participating in national seminars, and supporting faculty-led projects."
        },
        {
            title: "Author (Buddhism)",
            org: "National Curriculum Council",
            year: "2020 - 2021",
            desc: "Contributed to national-level textbooks and teaching guides. Collaborated with experts to align content with modern pedagogies & Pakistan’s education standards."
        },
        {
            title: "Research Officer",
            org: "Council of Islamic Ideology",
            year: "2019 - 2020",
            desc: "Co-edited the 'Ijtehad' flagship magazine. Conducted policy-oriented research on contemporary issues and supported drafting policy recommendations."
        },
        {
            title: "Lecturer (Islamic Studies)",
            org: "Govt. Women College Mari",
            year: "2015",
            desc: "Designed and delivered lessons to 200+ undergraduate students, improving classroom participation and shaping student learning outcomes."
        }
    ];

    return (
        <section ref={targetRef} id="experience" style={{ position: 'relative', height: '400vh', background: 'var(--primary)' }}>
            <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>

                {/* Animated Ambient Background for Experience Section */}
                <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.4, 0.15], rotate: [0, 90, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: 'absolute', right: '-10%', top: '10%',
                        width: '70vw', height: '70vw',
                        background: 'radial-gradient(circle, rgba(255, 93, 143, 0.15) 0%, transparent 70%)',
                        filter: 'blur(100px)',
                        zIndex: 0,
                        pointerEvents: 'none'
                    }}
                />
                <motion.div
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.1, 0.2] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: 'absolute', left: '-10%', bottom: '-10%',
                        width: '60vw', height: '60vw',
                        background: 'radial-gradient(circle, rgba(157, 78, 221, 0.15) 0%, transparent 70%)',
                        filter: 'blur(100px)',
                        zIndex: 0,
                        pointerEvents: 'none'
                    }}
                />

                {/* Left Side Header Title */}
                <div style={{ paddingLeft: '8%', minWidth: '350px', zIndex: 10 }}>
                    <h2 style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', fontWeight: 700, lineHeight: 1, letterSpacing: '-2px' }}>
                        CAREER<br /><span className="text-accent">HISTORY</span>
                    </h2>
                    <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', marginTop: '20px', fontWeight: 300, display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ width: '40px', height: '1px', background: 'var(--accent)', display: 'block' }}></span>
                        Scroll sideways to explore
                    </p>
                </div>

                {/* Horizontally Scrolling Cards */}
                <motion.div style={{ x, display: 'flex', gap: '30px', paddingLeft: '80px', paddingRight: '40vw', zIndex: 10 }}>
                    {experiences.map((exp, index) => (
                        <div key={index} className="glass-card hover-glow" style={{
                            minWidth: '400px',
                            height: '420px',
                            padding: '40px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            background: 'rgba(15, 8, 25, 0.5)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(15px)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{ fontSize: '6rem', color: 'rgba(255,255,255,0.02)', fontWeight: 800, position: 'absolute', top: '0px', right: '15px', pointerEvents: 'none' }}>
                                {(index + 1).toString().padStart(2, '0')}
                            </div>

                            <span style={{ color: 'var(--accent)', fontWeight: 600, letterSpacing: '2px', fontSize: '0.85rem', marginBottom: '15px', display: 'block' }}>
                                {exp.year}
                            </span>

                            <h3 style={{ fontSize: '1.6rem', fontWeight: 600, color: 'var(--text-light)', marginBottom: '8px', lineHeight: 1.2 }}>
                                {exp.title}
                            </h3>

                            <h4 style={{ fontSize: '1rem', color: '#BFA7D4', marginBottom: '25px', fontWeight: 500 }}>
                                {exp.org}
                            </h4>

                            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                                {exp.desc}
                            </p>
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default Experience;
