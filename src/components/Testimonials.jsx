import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
    const testimonials = [
        { text: "Dr. Shomaila brings a rare blend of deep academic rigor and grassroots practical understanding. Her policy frameworks have shifted paradigms.", author: "Director of Research", org: "International Policy Institute" },
        { text: "A fierce advocate for education. Working alongside her on curriculum development was transformative for our educational ecosystem.", author: "Senior Official", org: "National Education Board" },
    ];

    const [current, setCurrent] = useState(0);

    return (
        <section id="testimonials" style={{ padding: '100px 5%', background: 'rgba(255,255,255,0.02)' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', position: 'relative', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5 }}
                        style={{ position: 'absolute', width: '100%' }}>

                        <p style={{ fontSize: '2rem', fontStyle: 'italic', fontWeight: 300, color: 'var(--text-light)', marginBottom: '30px', lineHeight: 1.4 }}>
                            "{testimonials[current].text}"
                        </p>
                        <h4 style={{ fontSize: '1.2rem', color: 'var(--accent)' }}>{testimonials[current].author}</h4>
                        <p style={{ color: 'var(--text-muted)' }}>{testimonials[current].org}</p>

                    </motion.div>
                </AnimatePresence>

                <div style={{ position: 'absolute', bottom: '-20px', display: 'flex', gap: '10px' }}>
                    {testimonials.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrent(idx)}
                            style={{ width: '12px', height: '12px', borderRadius: '50%', background: idx === current ? 'var(--accent)' : 'var(--glass-border)', border: 'none', cursor: 'pointer', transition: 'background 0.3s' }}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
