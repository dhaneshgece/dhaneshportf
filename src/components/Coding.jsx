import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

// Custom number counter component
const AnimatedCounter = ({ value, duration = 1.2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end)) return;

    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const counter = () => {
      frame++;
      const progress = frame / totalFrames;
      const currentCount = Math.round(end * (1 - Math.pow(1 - progress, 2))); // Quadratic ease-out
      
      setCount(currentCount);

      if (frame < totalFrames) {
        requestAnimationFrame(counter);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(counter);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function Coding() {
  const { codingProfile } = portfolioData;

  return (
    <section id="coding" className="relative py-20 bg-[#faf9f6] text-slate-800 border-t border-[#e2e0d7] engineering-grid">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12 max-w-4xl mx-auto">
          <span className="font-mono text-xs font-bold text-brand-orange tracking-widest">
            06 / PROBLEM SOLVING
          </span>
          <div className="h-[1px] w-12 bg-brand-orange mt-2" />
        </div>

        {/* Counter Panel Frame */}
        <div className="max-w-4xl mx-auto instrument-panel-accent p-8 sm:p-12 rounded-sm bg-[#fcfbfa] relative overflow-hidden">
          
          {/* Metal screws */}
          <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1 h-[1px] bg-slate-450 rotate-45" /></div>
          <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1 h-[1px] bg-slate-450 -rotate-45" /></div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Column: LCD Digital Readout Box */}
            <div className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left">
              
              <div className="font-mono text-[9px] font-bold text-slate-400 bg-slate-100 border border-[#e2e0d7] px-2.5 py-0.5 rounded-sm uppercase tracking-wider mb-4">
                GAUGE_ID // COUNTER_SLOT
              </div>

              {/* Digital Instrument Readout screen */}
              <div className="border border-[#e2e0d7] rounded-sm p-5 bg-[#fffefc] w-64 shadow-inner flex flex-col items-center">
                <div className="w-full flex justify-between font-mono text-[7px] text-slate-400 border-b border-[#faf9f5] pb-1 mb-2">
                  <span>SCALE: x1</span>
                  <span>AUTO_ZERO</span>
                </div>
                
                {/* Large high-contrast digit screen */}
                <div className="text-5xl font-mono font-extrabold text-slate-800 tracking-tighter tabular-nums drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                  <AnimatedCounter value="250" />+
                </div>
                
                <div className="text-[9px] font-mono font-bold text-brand-orange uppercase tracking-widest mt-2">
                  {codingProfile.label}
                </div>
              </div>

            </div>

            {/* Right Column: Platform credentials */}
            <div className="md:col-span-6 flex flex-col items-center md:items-end justify-center text-center md:text-right space-y-6">
              
              <div className="space-y-2">
                <h3 className="text-xl font-bold font-sans text-slate-900">
                  {codingProfile.platform}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed font-sans max-w-sm md:ml-auto">
                  Algorithmic logic validation and active coding tracks. Resolving complex logic sequences utilizing highly optimized execution flows in C.
                </p>
              </div>

              {/* View SkillRack profile button */}
              <a 
                href={codingProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-brand-orange hover:bg-brand-orange-light text-white font-mono text-xs font-bold tracking-widest transition-all hover:shadow-[0_4px_10px_rgba(217,119,6,0.2)] flex items-center space-x-2"
              >
                <span>VIEW SKILLRACK PROFILE</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

            </div>

          </div>

          {/* Diagnostic footer of counter container */}
          <div className="mt-8 pt-3 border-t border-[#e2e0d7]/70 font-mono text-[8px] text-slate-400 flex justify-between">
            <span>REGISTER // ADDR_0x4FF8</span>
            <span>AUDIT_CHECK: PASS</span>
          </div>

        </div>

      </div>
    </section>
  );
}
