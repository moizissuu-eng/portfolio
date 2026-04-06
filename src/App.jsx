import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Impact from './components/Impact';
import Skills from './components/Skills';
import MapSection from './components/MapSection';
import ThoughtLeadership from './components/ThoughtLeadership';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Impact />
        <Skills />
        <MapSection />
        <ThoughtLeadership />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
