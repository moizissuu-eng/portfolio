import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const coreSkills = [
        { name: "Policy Research & Advocacy", val: "95%" },
        { name: "Community Engagement", val: "90%" },
        { name: "Monitoring & Evaluation", val: "85%" },
        { name: "Curriculum Development", val: "90%" },
    ];

    return (
        <section id="skills" style={{ padding: '150px 5%', minHeight: '80vh' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '60px' }}>

                <div style={{ flex: '1 1 400px' }}>
                    <motion.h2
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        style={{ fontSize: '3.5rem', fontWeight: 700, marginBottom: '20px' }}>
                        CORE <span className="text-accent">SKILLS</span>
                    </motion.h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '40px' }}>Multidisciplinary expertise spanning over two decades of applied research.</p>
                </div>

                <div style={{ flex: '2 1 500px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    {coreSkills.map((skill, idx) => (
                        <div key={idx}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <span style={{ fontWeight: 500, fontSize: '1.1rem' }}>{skill.name}</span>
                                <span style={{ color: 'var(--accent)' }}>{skill.val}</span>
                            </div>
                            <div style={{ height: '6px', background: 'var(--glass-border)', borderRadius: '3px', overflow: 'hidden' }}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: skill.val }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.5, delay: 0.2 * idx, ease: "easeOut" }}
                                    style={{ height: '100%', background: 'var(--accent)' }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Skills;
