import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Hero() {
  const { name, title, mainStatement, bio, email, socialLinks } = portfolioData.personalInfo;

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 60;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden bg-[#faf9f6] text-slate-800 engineering-grid">
      
      {/* Blueprint fine lines overlay */}
      <div className="absolute inset-y-0 left-12 w-[1px] bg-brand-orange/10 pointer-events-none" />
      <div className="absolute inset-y-0 left-1/3 w-[1px] bg-brand-orange/5 pointer-events-none hidden md:block" />
      <div className="absolute inset-y-0 right-12 w-[1px] bg-brand-orange/10 pointer-events-none" />

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Technical Editorial Typography */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          
          {/* Top Technical Metadata label */}
          <div className="font-mono text-[9px] font-bold tracking-widest text-slate-400 flex items-center space-x-2">
            <span>[ SYSTEM_INIT ]</span>
            <span className="text-brand-orange">●</span>
            <span>PORTFOLIO / ECE / 2026</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-slate-900 font-sans">
              {name}
            </h1>
            <h2 className="text-sm sm:text-base font-bold text-brand-orange font-mono tracking-widest uppercase">
              {title}
            </h2>
          </div>

          {/* Large Editorial Statement */}
          <p className="text-xl sm:text-2xl font-sans font-medium text-slate-700 leading-snug border-l-3 border-brand-orange pl-4 py-1">
            "{mainStatement}"
          </p>

          {/* Detailed Paragraph Bio */}
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-sans max-w-xl">
            {bio}
          </p>

          {/* CTA Industrial Orange Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3 bg-brand-orange hover:bg-brand-orange-light text-white font-mono text-xs font-bold tracking-widest transition-all hover:shadow-[0_4px_12px_rgba(217,119,6,0.25)] flex items-center space-x-2 group cursor-pointer"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3 border border-[#cbd5e1] hover:border-brand-orange bg-[#fcfbfa] hover:bg-[#fffdfa] text-slate-700 hover:text-brand-orange font-mono text-xs font-bold tracking-widest transition-all cursor-pointer"
            >
              CONTACT ME
            </button>
          </div>

          {/* Secondary Technical Links */}
          <div className="flex items-center space-x-6 pt-4 border-t border-[#e2e0d7] font-mono text-[9px] font-bold text-slate-400">
            <a 
              href={`https://linkedin.com/in/${socialLinks.linkedin}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-brand-orange transition-colors flex items-center space-x-1"
            >
              <span>[ LINKEDIN ]</span>
            </a>
            <a 
              href={`https://github.com/${socialLinks.github}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-brand-orange transition-colors flex items-center space-x-1"
            >
              <span>[ GITHUB ]</span>
            </a>
            <a 
              href={`https://skillrack.com/profile/${socialLinks.skillrack}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-brand-orange transition-colors flex items-center space-x-1"
            >
              <span>[ SKILLRACK ]</span>
            </a>
            <a 
              href={`mailto:${email}`}
              className="hover:text-brand-orange transition-colors flex items-center space-x-1"
            >
              <span>[ EMAIL ]</span>
            </a>
          </div>

        </div>

        {/* Right Side: Digital Instrument Panel Visual */}
        <div className="lg:col-span-6 flex justify-center items-center relative h-[380px] sm:h-[450px]">
          <div className="w-full h-full max-w-[480px] bg-[#fcfbfa] border border-[#e2e0d7] rounded-sm p-5 relative shadow-sm flex flex-col justify-between overflow-hidden">
            
            {/* Metal Screw details at the 4 corners of the instrument panel */}
            <div className="absolute top-2 left-2 w-2 h-2 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1.5 h-[1px] bg-slate-450 rotate-45" /></div>
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1.5 h-[1px] bg-slate-450 -rotate-45" /></div>
            <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1.5 h-[1px] bg-slate-450 -rotate-45" /></div>
            <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1.5 h-[1px] bg-slate-450 rotate-45" /></div>

            {/* Panel Header */}
            <div className="flex justify-between items-center border-b border-[#e2e0d7] pb-3 mb-2 font-mono text-[9px] font-bold text-slate-500">
              <span className="flex items-center space-x-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-ping" />
                <span className="text-slate-800">STATUS: ON-LINE</span>
              </span>
              <span>DEV_KIT_V1 // MODEL: ESP32-32E</span>
            </div>

            {/* System Signal Flow Schematic SVG */}
            <div className="flex-1 flex items-center justify-center relative">
              <svg 
                viewBox="0 0 500 240" 
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Horizontal flow line connecting all blocks */}
                <line x1="40" y1="120" x2="460" y2="120" stroke="#e2e0d7" strokeWidth="1" />
                <line x1="40" y1="120" x2="460" y2="120" stroke="#d97706" strokeWidth="1" strokeDasharray="5 10" className="blueprint-line-animate opacity-60" />

                {/* FLOW BLOCKS */}

                {/* 1. SENSOR Block */}
                <g transform="translate(40, 75)">
                  <rect x="0" y="0" width="70" height="90" rx="3" fill="#faf9f6" stroke="#e2e0d7" strokeWidth="1.5" />
                  <rect x="0" y="0" width="70" height="15" rx="3" fill="#f1efe6" stroke="#e2e0d7" strokeWidth="1.5" />
                  <text x="35" y="10" textAnchor="middle" className="fill-slate-600 font-mono text-[7px] font-bold">SENSOR</text>
                  <circle cx="35" cy="45" r="16" fill="none" stroke="#e2e0d7" strokeWidth="1" />
                  {/* Wave representation in sensor dial */}
                  <path d="M 23 45 Q 29 35 35 45 T 47 45" fill="none" stroke="#d97706" strokeWidth="1.5" />
                  <text x="35" y="75" textAnchor="middle" className="fill-slate-400 font-mono text-[6px]">ANALOG_OUT</text>
                </g>

                {/* 2. SIGNAL ACQUISITION Block */}
                <g transform="translate(145, 75)">
                  <rect x="0" y="0" width="75" height="90" rx="3" fill="#faf9f6" stroke="#e2e0d7" strokeWidth="1.5" />
                  <rect x="0" y="0" width="75" height="15" rx="3" fill="#f1efe6" stroke="#e2e0d7" strokeWidth="1.5" />
                  <text x="37.5" y="10" textAnchor="middle" className="fill-slate-600 font-mono text-[7px] font-bold">SIGNAL ACQ</text>
                  {/* Op-amp triangle */}
                  <path d="M 22 35 L 52 50 L 22 65 Z" fill="none" stroke="#64748b" strokeWidth="1" />
                  <text x="30" y="52" className="fill-slate-500 font-mono text-[7px] font-bold">+</text>
                  <text x="26.5" y="10" className="fill-brand-orange font-mono text-[6px] font-bold">ADC</text>
                  <text x="37.5" y="75" textAnchor="middle" className="fill-slate-400 font-mono text-[6px]">12-BIT ADC</text>
                </g>

                {/* 3. ESP32 Processing Block */}
                <g transform="translate(255, 75)">
                  <rect x="0" y="0" width="85" height="90" rx="3" fill="#faf9f6" stroke="#d97706" strokeWidth="1.5" className="shadow-sm" />
                  <rect x="0" y="0" width="85" height="15" rx="3" fill="#fff5ea" stroke="#d97706" strokeWidth="1.5" />
                  <text x="42.5" y="10" textAnchor="middle" className="fill-brand-orange font-mono text-[7px] font-bold">ESP32 CORE</text>
                  {/* Microcontroller pin layout */}
                  <rect x="18" y="25" width="49" height="35" rx="1" fill="#f2f1eb" stroke="#e2e0d7" strokeWidth="1" />
                  <text x="42.5" y="45" textAnchor="middle" className="fill-slate-700 font-mono text-[8px] font-bold">32-BIT CPU</text>
                  <text x="42.5" y="75" textAnchor="middle" className="fill-slate-400 font-mono text-[6px]">PROCESS</text>
                  <circle cx="10" cy="50" r="2" className="fill-brand-orange animate-pulse" />
                </g>

                {/* 4. OUTPUT Block */}
                <g transform="translate(375, 75)">
                  <rect x="0" y="0" width="85" height="90" rx="3" fill="#faf9f6" stroke="#e2e0d7" strokeWidth="1.5" />
                  <rect x="0" y="0" width="85" height="15" rx="3" fill="#f1efe6" stroke="#e2e0d7" strokeWidth="1.5" />
                  <text x="42.5" y="10" textAnchor="middle" className="fill-slate-600 font-mono text-[7px] font-bold">OUTPUT</text>
                  {/* Mini plotter grid */}
                  <rect x="12" y="24" width="61" height="38" fill="#fdfdfb" stroke="#e2e0d7" strokeWidth="0.8" />
                  <line x1="12" y1="43" x2="73" y2="43" stroke="#f1efe6" strokeWidth="0.5" />
                  <line x1="42.5" y1="24" x2="42.5" y2="62" stroke="#f1efe6" strokeWidth="0.5" />
                  {/* Output graph plot */}
                  <path d="M 12 55 L 25 45 L 38 50 L 51 32 L 64 48 L 73 35" fill="none" stroke="#d97706" strokeWidth="1" />
                  <text x="42.5" y="75" textAnchor="middle" className="fill-slate-400 font-mono text-[6px]">UART / WIFI</text>
                </g>

                {/* Input label left */}
                <text x="10" y="123" className="fill-slate-400 font-mono text-[7px] font-bold">INPUT ➔</text>
                
                {/* Output label right */}
                <text x="470" y="123" className="fill-slate-400 font-mono text-[7px] font-bold">➔ OUT</text>
              </svg>
            </div>

            {/* Instrument Stats/Terminal Log Footer */}
            <div className="border-t border-[#e2e0d7] pt-2 mt-2 font-mono text-[8px] text-slate-500 grid grid-cols-3 gap-2">
              <div>
                <span className="text-slate-400">V_REF:</span> <span className="font-bold text-slate-700">3.302 V</span>
              </div>
              <div className="text-center">
                <span className="text-slate-400">CLK:</span> <span className="font-bold text-slate-700">240 MHz</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400">TEMP:</span> <span className="font-bold text-brand-orange">34.8°C</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
