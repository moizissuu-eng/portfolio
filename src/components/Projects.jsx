import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

const projectsData = [
    {
        id: 14,
        title: "Promoting Gandhara Civilization & Heritage for Sustainable Ecotourism",
        category: "Community Project",
        year: "2025",
        org: "PPAF",
        bgUrl: "/gandhara.jpg",
        content: "This extensive community engagement project aimed at revitalizing the Gandhara heritage sites in Pakistan. By mapping 12 critical historical locations and actively engaging with over 50 local artisans and stakeholders, the initiative engineered a sustainable ecotourism model. The strategy integrated cultural preservation directly into progressive tourism policies, ultimately structuring sustainable livelihood frameworks for local populations while safeguarding ancient Buddhist heritage."
    },
    {
        id: 13,
        title: "Religious Violence in Pakistani Society: An Analysis in the Light of Seerah",
        category: "Research Paper",
        year: "2025",
        org: "Baha Uddin Zakaria University",
        bgUrl: "/religious_violence.jpg",
        content: "An in-depth academic inquiry addressing the socio-religious triggers of violence within contemporary Pakistani society. By systematically juxtaposing current societal conflicts with the peaceful and diplomatic principles derived from the Seerah of the Holy Prophet (PBUH), this analysis develops a comprehensive framework for conflict resolution. The findings emphasize restoring original Islamic teachings on tolerance to combat radicalization."
    },
    {
        id: 12,
        title: "Socio-Economic Causes and Consequences of Exchange Marriage (Watta Satta)",
        category: "Research Paper (X Category)",
        year: "2024",
        org: "Remittance Review",
        bgUrl: "/watta_satta.jpg",
        content: "Published in an X-Category academic journal, this sociological study intensely analyzes the deep-rooted cultural phenomenon of 'Watta Satta' in rural Punjab. Leveraging qualitative field research, the paper dissects the intricate socio-economic dependencies that perpetuate exchange marriages. It highlights the profound legal and emotional consequences on women's rights and offers critical policy recommendations to align regional family laws with equitable social justice."
    },
    {
        id: 11,
        title: "The Uniqueness of Religion Islam among world Religions",
        category: "Research Paper",
        year: "2023",
        org: "Allama Iqbal Open University",
        bgUrl: "/uniqueness_islam.jpg",
        content: "A profound comparative study featured in 'The Common Teachings of World Religions'. This research systematically evaluates the core theological and social tenets of Islam against other major global faiths. By highlighting the structural uniqueness of Islamic monotheism, jurisprudence, and ethical codes, the paper establishes a robust academic dialogue aimed at fostering pluralistic understanding while preserving distinct theological identities."
    },
    {
        id: 10,
        title: "Study of the Council of Islamic Ideology Recommendations Regarding Dowry",
        category: "Research Paper (Y Category)",
        year: "2023",
        org: "Al-Khadim Research Journal",
        bgUrl: "/dowry.jpg",
        content: "Published in the Al-Khadim Research Journal, this vital policy analysis reviews the legislative recommendations drafted by the Council of Islamic Ideology against the exploitative practices of dowry (Jahez). The review contextualizes the socio-economic burdens imposed on families and evaluates the proposed legal caps on dowry expenses, advocating for stringent enforcement mechanisms to protect vulnerable social strata."
    },
    {
        id: 9,
        title: "Combating Conspiracies and Misconceptions about Islam: Case Study",
        category: "Research Paper",
        year: "2022",
        org: "Allama Iqbal Open University",
        bgUrl: "/islamophobia.png",
        content: "This comprehensive case study investigates the strategic role of modern Islamic scholars in dismantling Western conspiracies and global misconceptions regarding Islamic doctrine. By analyzing public discourses, debates, and literature, this research explores how intellectual defense mechanisms are deployed in the contemporary digital and globalized era to articulate a rational, peaceful, and orthodox narrative of Islam."
    },
    {
        id: 8,
        title: "Meaning and Concept of Diversity and Interfaith harmony in Pakistan",
        category: "Research Paper",
        year: "2022",
        org: "Islamic Research Institute",
        bgUrl: "/diversity.png",
        content: "Commissioned by the Islamic Research Institute, this critical exploration defines the parameters of religious pluralism within the complex framework of Pakistani society. The paper addresses systemic marginalization and proposes robust, culturally-adapted models for interfaith dialogue. It emphasizes that national cohesion can only be sustained through the constitutional and social acknowledgment of sectarian and religious diversity."
    },
    {
        id: 7,
        title: "Buddhism Curriculum for Single National Curriculum",
        category: "Curriculum Design",
        year: "2021",
        org: "National Curriculum Council",
        bgUrl: "/buddhism.jpg",
        content: "Serving as the lead author under the National Curriculum Council, this landmark educational framework established the official Buddhism curriculum for Pakistan's Single National Curriculum (SNC). The project involved rigorous collaboration with religious scholars and educationists to produce standardized textbooks and pedagogical guides that accurately reflect Buddhist history and ethics, explicitly scaled for national education integration."
    },
    {
        id: 6,
        title: "New Zealand’s Muslim and Multiculturalism by Erich Kolig",
        category: "Book Review",
        year: "2019",
        org: "Review Publication",
        bgUrl: "/new_zealand.jpg",
        content: "A critical academic review examining Erich Kolig’s analysis of identity, assimilation, and the multicultural challenges faced by Muslim minorites in New Zealand. This review synthesizes how secular states negotiate religious accommodations, offering parallel insights that are highly relevant to integration policies and the broader global discourse on Muslim diaspora identities."
    },
    {
        id: 5,
        title: "Muslim People: A world Ethnographic Survey",
        category: "Book Review",
        year: "2019",
        org: "Review Publication",
        bgUrl: "/ethnographic_survey.jpg",
        content: "A thorough academic review of Richard V. Weekes' monumental ethnographic survey. This evaluation critically assesses the demographic, cultural, and anthropological mapping of global Muslim populations. The write-up highlights the survey's importance in understanding the vast ethnic diversity within the Islamic world, challenging monolithic perceptions and emphasizing localized religious practices."
    },
    {
        id: 4,
        title: "Western Muslims and the Future of Islam by Dr. Tariq Ramadan",
        category: "Book Review",
        year: "2019",
        org: "Review Publication",
        bgUrl: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=1200&q=80",
        content: "An analytical review of Tariq Ramadan’s influential manifesto on the evolution of Islamic identity in the West. This critique delves into Ramadan’s concept of an independent Western Islamic identity, completely detached from cultural traditions of the East. It analyzes the socio-political challenges and the progressive jurisprudential frameworks proposed for Muslims living in secular, multicultural societies."
    },
    {
        id: 3,
        title: "Study of Recommendations Regarding Revocation of Marriage",
        category: "Policy Review",
        year: "2019",
        org: "Council of Islamic Ideology",
        bgUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=1200&q=80",
        content: "An intensive legal and theological analysis published in a Y-Category journal reviewing the Council of Islamic Ideology's reforms on the revocation of marriage (Khula and Talaq). The paper systematically examines the proposed amendments to family law meant to protect female marital rights, offering a critical assessment of the intersection between traditional Islamic jurisprudence and modern constitutional family laws."
    },
    {
        id: 2,
        title: "The Significance and Role of Interfaith Dialogue in Religious Pluralism",
        category: "Conference Pres.",
        year: "2019",
        org: "Fatima Jinnah Women University",
        bgUrl: "/interfaith.jpg",
        content: "Presented at a premier national conference at Fatima Jinnah Women University, this research underscores interfaith dialogue as an imperative strategic tool for conflict mitigation in a pluralistic world. The paper outlines actionable frameworks for reducing communal friction by fostering mutual academic and theological respect, targeting policymakers and community influencers."
    },
    {
        id: 1,
        title: "An Analytical study of 'The Cambridge Companion to Muhammad'",
        category: "Research Paper",
        year: "2015",
        org: "Publication",
        bgUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
        content: "A rigorous critical examination of Waleed A. Saleh’s contributions to orientalist and contemporary Islamic studies. This paper dissects the thematic representations of the Prophet Muhammad in Western academia, meticulously addressing methodological biases and historical accuracy. It serves as a vital scholarly counter-narrative intended to fortify authentic Islamic historiography in international academic circles."
    }
];

const Projects = () => {
    const [selectedId, setSelectedId] = useState(null);

    // Block scrolling behind modal
    useEffect(() => {
        if (selectedId) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [selectedId]);

    const getProject = (id) => projectsData.find(p => p.id === id);

    return (
        <section id="projects" style={{ padding: '150px 5%', minHeight: '100vh', position: 'relative' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', fontWeight: 700, marginBottom: '20px', letterSpacing: '-1px' }}>
                    PROJECTS <span className="text-accent">&</span> RESEARCH
                </motion.h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '60px', maxWidth: '600px' }}>
                    A comprehensive archive of selected academic publications, policy reviews, and community developments spanning the past decade.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '25px' }}>
                    {projectsData.map((proj) => (
                        <motion.div
                            key={proj.id}
                            layoutId={`card-${proj.id}`}
                            onClick={() => setSelectedId(proj.id)}
                            className="glass-card hover-glow"
                            style={{
                                padding: '40px',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                backgroundColor: 'rgba(15, 8, 25, 0.9)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                height: '320px',
                                display: 'flex',
                                flexDirection: 'column'
                            }}>

                            {/* Dark Premium Photographic Background */}
                            <motion.div
                                layoutId={`bg-${proj.id}`}
                                style={{
                                    position: 'absolute',
                                    top: 0, left: 0, right: 0, bottom: 0,
                                    backgroundImage: `url(${proj.bgUrl})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    zIndex: -1,
                                    opacity: 0.15,
                                    filter: 'grayscale(60%) contrast(120%)'
                                }}
                            />

                            {/* Inner Dim Overlay */}
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(15,8,25,0.3), rgba(15,8,25,0.9))', zIndex: -1 }}></div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <motion.span layoutId={`cat-${proj.id}`} style={{ color: 'var(--accent)', fontSize: '0.85rem', letterSpacing: '0.1em', fontWeight: 600 }}>{proj.category}</motion.span>
                                <motion.span layoutId={`yr-${proj.id}`} style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{proj.year}</motion.span>
                            </div>

                            <motion.h3 layoutId={`title-${proj.id}`} style={{ fontSize: '1.4rem', fontWeight: 600, color: '#fff', marginBottom: '15px', lineHeight: 1.4 }}>
                                {proj.title}
                            </motion.h3>

                            <motion.div layoutId={`icon-${proj.id}`} style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-light)' }}>
                                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Explore Overview</span>
                                <div style={{ width: '35px', height: '35px', borderRadius: '50%', border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <ArrowUpRight size={16} color="var(--accent)" />
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Expanding Premium Modal Overlay */}
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            background: 'rgba(0, 0, 0, 0.85)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            zIndex: 9999,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '20px'
                        }}
                        onClick={() => setSelectedId(null)}
                    >
                        {(() => {
                            const p = getProject(selectedId);
                            return (
                                <motion.div
                                    layoutId={`card-${p.id}`}
                                    onClick={(e) => e.stopPropagation()}
                                    style={{
                                        width: '100%',
                                        maxWidth: '1000px',
                                        height: 'auto',
                                        maxHeight: '90vh',
                                        background: 'rgba(20, 10, 30, 0.95)',
                                        borderRadius: '30px',
                                        overflow: 'hidden',
                                        position: 'relative',
                                        border: '1px solid rgba(255, 162, 217, 0.3)',
                                        boxShadow: '0 40px 100px rgba(0,0,0,0.9)',
                                        display: 'flex',
                                        flexDirection: 'column'
                                    }}
                                >
                                    {/* Expanded Background Image Blend */}
                                    <motion.div
                                        layoutId={`bg-${p.id}`}
                                        style={{
                                            position: 'absolute',
                                            top: 0, left: 0, right: 0, bottom: 0,
                                            backgroundImage: `url(${p.bgUrl})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                            zIndex: 0,
                                            opacity: 0.3,
                                            mixBlendMode: 'screen',
                                            filter: 'hue-rotate(30deg) saturate(1.5)'
                                        }}
                                    />

                                    {/* Scrolling Container for Content */}
                                    <div style={{ position: 'relative', zIndex: 10, padding: 'clamp(40px, 6vw, 80px)', overflowY: 'auto' }}>

                                        <button onClick={() => setSelectedId(null)} style={{ position: 'absolute', top: '30px', right: '30px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', transition: 'background 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--accent)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
                                            <X size={24} />
                                        </button>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', marginTop: '10px' }}>
                                            <motion.span layoutId={`cat-${p.id}`} style={{ background: 'rgba(255, 93, 143, 0.2)', padding: '8px 20px', borderRadius: '30px', color: 'var(--accent)', fontSize: '0.9rem', letterSpacing: '0.1em', fontWeight: 600 }}>{p.category}</motion.span>
                                            <motion.span layoutId={`yr-${p.id}`} style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600, fontSize: '1.4rem' }}>{p.year}</motion.span>
                                        </div>

                                        <motion.h3 layoutId={`title-${p.id}`} style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 700, color: '#fff', marginBottom: '20px', lineHeight: 1.2 }}>
                                            {p.title}
                                        </motion.h3>

                                        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ fontSize: '1.1rem', color: '#BFA7D4', fontWeight: 500, marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <span style={{ width: '40px', height: '1px', background: 'var(--accent)' }}></span>
                                            {p.org}
                                        </motion.p>

                                        {/* Dynamic Content Write-up */}
                                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ background: 'rgba(0,0,0,0.4)', padding: '30px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '30px' }}>
                                            <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.9)' }}>
                                                {p.content}
                                            </p>
                                        </motion.div>

                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ display: 'flex', gap: '20px', paddingBottom: '20px' }}>
                                            <a href="#" style={{ padding: '15px 35px', background: 'var(--accent)', color: 'var(--primary)', borderRadius: '30px', fontWeight: 600, textDecoration: 'none', transition: 'transform 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                                                Request Publication PDF
                                            </a>
                                        </motion.div>
                                    </div>

                                </motion.div>
                            );
                        })()}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
