import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FocusAreas from './components/FocusAreas';
import FeaturedProject from './components/FeaturedProject';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Coding from './components/Coding';
import Education from './components/Education';
import Certification from './components/Certification';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#faf9f6] min-h-screen text-slate-800 selection:bg-brand-orange selection:text-white">
      {/* Technical Ruler Navbar */}
      <Navbar />

      {/* Structured Blueprint Sections */}
      <main>
        {/* Full-Screen Instrument Hero */}
        <Hero />
        
        {/* 01 / About Spec Sheet */}
        <About />
        
        {/* 02 / Asymmetric Control Panel Focus Areas */}
        <FocusAreas />
        
        {/* 03 / Optical Signal Featured Project Flowchart */}
        <FeaturedProject />
        
        {/* 04 / Vertical Engineering Timeline Experience */}
        <Experience />
        
        {/* 05 / Component Inventory Skills */}
        <Skills />
        
        {/* 06 / High-Contrast Digital Readout Coding Counter */}
        <Coding />
        
        {/* 07 / Milestone Chronology Education */}
        <Education />
        
        {/* 08 / Physical Document styled Certification */}
        <Certification />
        
        {/* 09 / Minimal validated Contact Entry */}
        <Contact />
      </main>

      {/* Blueprint Borders Footer */}
      <Footer />
    </div>
  );
}
