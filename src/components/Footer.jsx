import React from 'react';
import Logo from './Logo';

const Footer = () => {
    return (
        <footer style={{
            padding: '60px 5% 30px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            background: 'rgba(6,2,18,0.8)',
            backdropFilter: 'blur(20px)',
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Top row */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '24px',
                    marginBottom: '40px',
                }}>
                    <Logo />
                    <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
                        {['#about', '#experience', '#work', '#impact', '#contact'].map((href, i) => (
                            <a key={i} href={href} style={{
                                color: 'rgba(255,255,255,0.45)',
                                fontSize: '0.78rem',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                textDecoration: 'none',
                                transition: 'color 0.3s',
                            }}
                                onMouseEnter={e => e.target.style.color = '#C8A96A'}
                                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
                            >
                                {href.replace('#', '')}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(200,169,106,0.3), rgba(255,126,179,0.3), transparent)',
                    marginBottom: '28px',
                }} />

                {/* Bottom row */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px',
                }}>
                    <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem', margin: 0 }}>
                        © {new Date().getFullYear()} Dr. Shomaila Mumtaz. All Rights Reserved.
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.72rem', margin: 0, letterSpacing: '1px' }}>
                        Designed & Developed by{' '}
                        <span style={{ color: 'rgba(200,169,106,0.6)', fontWeight: 600 }}>
                            OutMax Technologies
                        </span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
