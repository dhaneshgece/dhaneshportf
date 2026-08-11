import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const { statusText } = portfolioData.personalInfo;

  const navItems = [
    { label: 'ABOUT', id: 'about' },
    { label: 'PROJECTS', id: 'projects' },
    { label: 'EXPERIENCE', id: 'experience' },
    { label: 'SKILLS', id: 'skills' },
    { label: 'EDUCATION', id: 'education' },
    { label: 'CONTACT', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll Spy
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 60; // navbar height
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
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-200 border-b ${
      scrolled 
        ? 'bg-[#faf9f6]/95 backdrop-blur-sm border-[#e2e0d7] shadow-sm py-2' 
        : 'bg-[#faf9f6] border-[#faf9f6] py-3.5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Left branding */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-3 cursor-pointer select-none"
        >
          <span className="font-mono text-xs font-bold tracking-wider text-slate-800">
            DHANESH <span className="text-brand-orange">/</span> ECE
          </span>
          
          {/* Opportunities Status Light */}
          <span className="hidden sm:inline-flex items-center text-[9px] font-mono text-brand-orange bg-amber-550/5 border border-brand-orange/20 px-2.5 py-0.5 rounded-sm font-semibold tracking-wider uppercase">
            {statusText}
          </span>
        </div>

        {/* Right Menu Links (Desktop) */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider transition-all relative ${
                activeSection === item.id 
                  ? 'text-brand-orange' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-brand-orange" />
              )}
            </button>
          ))}
        </div>

        {/* Mobile menu and status light wrapper */}
        <div className="flex items-center space-x-3 lg:hidden">
          <span className="sm:hidden text-[9px] font-mono text-brand-orange bg-amber-50 px-2 py-0.5 rounded border border-brand-orange/20">
            ● AVAILABLE
          </span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 text-slate-600 hover:text-brand-orange transition-colors"
            aria-label="Toggle Navigation"
          >
            {isOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>

      </div>

      {/* Mobile Nav Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#faf9f6] border-b border-[#e2e0d7] px-6 py-4 shadow-md animate-in fade-in slide-in-from-top-2 duration-155">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left py-2 font-mono text-[11px] font-bold tracking-widest ${
                  activeSection === item.id ? 'text-brand-orange pl-2 border-l border-brand-orange' : 'text-slate-500 pl-0'
                } transition-all`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
