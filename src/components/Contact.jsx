import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { FaResearchgate, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" style={{ padding: '150px 5%', background: 'linear-gradient(to top, var(--primary-glow), var(--primary))', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="glass-card"
                    style={{
                        padding: '60px',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '60px',
                        background: 'rgba(15, 8, 25, 0.4)',
                        boxShadow: '0 15px 50px rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(30px)',
                        border: '1px solid rgba(255,255,255,0.05)'
                    }}>

                    {/* Left: Contact Info & Socials */}
                    <div style={{ flex: '1 1 350px' }}>
                        <h2 style={{ fontSize: '3.5rem', fontWeight: 700, marginBottom: '20px', lineHeight: 1.1 }}>
                            Let's <br /><span className="crazy-text" style={{ fontSize: '4rem' }}>Connect</span>
                        </h2>
                        <p style={{ color: 'var(--text-light)', marginBottom: '40px', fontSize: '1.05rem', lineHeight: 1.6, opacity: 0.8 }}>
                            Available for policy consulting, speaking engagements, and academic collaborations. Reach out directly or drop a message via the secure form.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', marginBottom: '50px' }}>
                            <a href="mailto:shomailashah1@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1.1rem', color: 'var(--text-light)', textDecoration: 'none' }} className="hover-accent">
                                <div style={{ minWidth: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255, 93, 143, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', border: '1px solid rgba(255, 93, 143, 0.2)' }}>
                                    <Mail size={22} />
                                </div>
                                shomailashah1@gmail.com
                            </a>
                            <a href="tel:+923361321337" style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1.1rem', color: 'var(--text-light)', textDecoration: 'none' }} className="hover-accent">
                                <div style={{ minWidth: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255, 93, 143, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', border: '1px solid rgba(255, 93, 143, 0.2)' }}>
                                    <Phone size={22} />
                                </div>
                                +92-3361321337
                            </a>
                        </div>

                        {/* Premium Social Links */}
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <motion.a
                                whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(255,162,217,0.3)', backgroundColor: 'var(--accent)', color: 'var(--primary)', borderColor: 'var(--accent)' }}
                                href="#"
                                style={{ width: '50px', height: '50px', borderRadius: '15px', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', border: '1px solid rgba(255,255,255,0.1)', transition: 'background 0.3s' }}>
                                <FaLinkedin size={22} />
                            </motion.a>
                            <motion.a
                                whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(255,162,217,0.3)', backgroundColor: 'var(--accent)', color: 'var(--primary)', borderColor: 'var(--accent)' }}
                                href="#"
                                style={{ width: '50px', height: '50px', borderRadius: '15px', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', border: '1px solid rgba(255,255,255,0.1)', transition: 'background 0.3s' }}>
                                <FaResearchgate size={22} />
                            </motion.a>
                            <motion.a
                                whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(255,162,217,0.3)', backgroundColor: 'var(--accent)', color: 'var(--primary)', borderColor: 'var(--accent)' }}
                                href="#"
                                style={{ width: '50px', height: '50px', borderRadius: '15px', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', border: '1px solid rgba(255,255,255,0.1)', transition: 'background 0.3s' }}>
                                <FaTwitter size={22} />
                            </motion.a>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div style={{ flex: '1 1 400px', background: 'rgba(0,0,0,0.3)', padding: '50px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                                <input type="text" placeholder="Your Name" style={{ flex: '1 1 150px', padding: '18px 20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', borderRadius: '12px', outline: 'none', fontSize: '0.95rem' }} />
                                <input type="email" placeholder="Email Address" style={{ flex: '1 1 150px', padding: '18px 20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', borderRadius: '12px', outline: 'none', fontSize: '0.95rem' }} />
                            </div>
                            <input type="text" placeholder="Subject" style={{ padding: '18px 20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', borderRadius: '12px', outline: 'none', fontSize: '0.95rem' }} />
                            <textarea placeholder="Tell me about your project or inquiry..." rows="5" style={{ padding: '18px 20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', borderRadius: '12px', outline: 'none', resize: 'none', fontSize: '0.95rem' }}></textarea>

                            <motion.button
                                whileHover={{ scale: 1.02, backgroundColor: 'var(--accent)', color: 'var(--primary)' }}
                                whileTap={{ scale: 0.98 }}
                                type="button"
                                style={{
                                    padding: '18px 40px',
                                    background: 'transparent',
                                    border: '1px solid var(--accent)',
                                    color: 'var(--accent)',
                                    fontWeight: 600,
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    fontSize: '1.05rem',
                                    marginTop: '15px'
                                }}
                            >
                                Send Secure Message
                            </motion.button>
                        </form>
                    </div>

                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
