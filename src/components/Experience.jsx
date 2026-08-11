import React from 'react';
import { portfolioData } from '../data/portfolio';

export default function Experience() {
  const exp = portfolioData.experience;

  return (
    <section id="experience" className="relative py-20 bg-[#faf9f6] text-slate-800 border-t border-[#e2e0d7] engineering-grid">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <span className="font-mono text-xs font-bold text-brand-orange tracking-widest">
            04 / EXPERIENCE
          </span>
          <div className="h-[1px] w-12 bg-brand-orange mt-2" />
        </div>

        {/* Timeline Path Container */}
        <div className="max-w-3xl mx-auto relative pl-8 border-l border-brand-orange/20 py-4">
          
          {/* Timeline Node Bullet */}
          <div className="absolute -left-[5px] top-4 h-2 w-2 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(217,119,6,0.6)]" />

          {/* Internship Card (Instrument panel style) */}
          <div className="instrument-panel p-6 sm:p-8 rounded-sm relative bg-[#fcfbfa]">
            
            {/* Screw details */}
            <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full border border-slate-300 bg-slate-100 flex items-center justify-center"><div className="w-[4px] h-[1px] bg-slate-400 rotate-45" /></div>
            <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full border border-slate-300 bg-slate-100 flex items-center justify-center"><div className="w-[4px] h-[1px] bg-slate-450 -rotate-45" /></div>

            {/* Header metadata details */}
            <div className="flex justify-between items-baseline border-b border-[#e2e0d7] pb-3 mb-6 font-mono text-[9px] font-bold text-slate-500">
              <span>RECORD_TYPE // INTERNSHIP_AUDIT</span>
              <span>CALENDAR_YEAR // 2026</span>
            </div>

            {/* Job Title & Badges */}
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-sans">
                {exp.title}
              </h3>
              
              {/* Technologies Badges */}
              <div className="flex flex-wrap gap-1.5">
                {exp.badges.map((badge, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[9px] font-bold text-brand-orange bg-amber-50 border border-brand-orange/20 px-2.5 py-0.5 rounded-sm uppercase"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Description paragraph */}
            <p className="text-slate-650 text-sm sm:text-base leading-relaxed mt-6 font-sans">
              {exp.description}
            </p>

            {/* Additional Competencies Checklist */}
            <div className="mt-8 pt-6 border-t border-[#e2e0d7]/70">
              <span className="font-mono text-[9px] font-bold text-slate-400 block mb-3 uppercase">
                ADDITIONAL_TESTED_COMPETENCIES
              </span>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[10px] text-slate-600">
                {exp.additionalAreas.map((area, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="text-brand-orange">✓</span>
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification signature at the footer */}
            <div className="mt-8 pt-4 border-t border-[#e2e0d7] font-mono text-[8px] text-slate-400 flex justify-between">
              <span>VERIFIED: MERN_STACK_STAMP</span>
              <span>INTERN_ID // Dhanesh.G</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
