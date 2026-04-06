import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const Navbar = () => {
    const links = ['ABOUT', 'EXPERIENCE', 'WORK', 'IMPACT', 'LET\'S TALK'];

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100, delay: 0.1 }}
            style={{
                position: 'fixed',
                top: '25px',
                left: '50%',
                x: '-50%', // Uses Framer Motion's optimized transform rendering
                width: '90%',
                maxWidth: '1100px',
                padding: '12px 30px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 100,
                background: 'rgba(15, 8, 25, 0.45)', // Sleeker, more translucent background
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '50px',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4)'
            }}
        >
            <Logo />

            <motion.nav
                initial="hidden"
                animate="visible"
                variants={{
                    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } }
                }}
                style={{ display: 'flex', gap: '35px', alignItems: 'center' }}
            >
                {links.map((link, i) => (
                    <motion.div
                        key={i}
                        variants={{
                            hidden: { opacity: 0, y: -20 },
                            visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120 } }
                        }}
                    >
                        {link === "LET'S TALK" ? (
                            <motion.a
                                href="#contact"
                                whileHover={{ scale: 1.05, backgroundColor: 'var(--accent)', color: 'var(--primary)', boxShadow: '0 0 20px rgba(255, 162, 217, 0.4)' }}
                                whileTap={{ scale: 0.95 }}
                                style={{
                                    padding: '10px 28px',
                                    borderRadius: '30px',
                                    background: 'transparent',
                                    border: '1px solid var(--accent)',
                                    color: 'var(--accent)',
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    letterSpacing: '1.5px',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer',
                                    display: 'inline-block'
                                }}
                            >
                                {link}
                            </motion.a>
                        ) : (
                            <motion.a
                                href={`#${link.toLowerCase()}`}
                                className="nav-link"
                                whileHover={{ y: -2 }}
                                style={{
                                    fontSize: '0.75rem',
                                    fontWeight: 500,
                                    letterSpacing: '2px',
                                    color: 'var(--text-light)',
                                    position: 'relative',
                                    cursor: 'pointer',
                                    display: 'inline-block'
                                }}
                            >
                                {link}
                            </motion.a>
                        )}
                    </motion.div>
                ))}
            </motion.nav>
        </motion.header>
    );
};

export default Navbar;
