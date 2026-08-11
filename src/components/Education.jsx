import React from 'react';
import { portfolioData } from '../data/portfolio';

export default function Education() {
  const { education } = portfolioData;

  // Chronological sort: SSLC -> Diploma -> BE
  const sortedEdu = [...education].sort((a, b) => {
    const yearA = parseInt(a.period.split(' ')[0], 10);
    const yearB = parseInt(b.period.split(' ')[0], 10);
    return yearA - yearB;
  });

  return (
    <section id="education" className="relative py-20 bg-[#faf9f6] text-slate-800 border-t border-[#e2e0d7] engineering-grid">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <span className="font-mono text-xs font-bold text-brand-orange tracking-widest">
            07 / EDUCATION
          </span>
          <div className="h-[1px] w-12 bg-brand-orange mt-2" />
        </div>

        {/* Technical Timeline */}
        <div className="max-w-3xl mx-auto relative pl-8 border-l border-[#cbd5e1] py-4">
          
          {sortedEdu.map((edu, idx) => {
            const isHighlighted = edu.highlighted;
            return (
              <div key={edu.id} className="relative mb-12 last:mb-0">
                
                {/* Timeline Bullet Node */}
                <div className={`absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-2 bg-[#faf9f6] flex items-center justify-center ${
                  isHighlighted 
                    ? 'border-brand-orange shadow-[0_0_8px_rgba(217,119,6,0.6)]' 
                    : 'border-[#cbd5e1]'
                }`}>
                  {isHighlighted && <div className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse" />}
                </div>

                {/* Timeline content card */}
                <div className={`p-6 rounded-sm relative ${
                  isHighlighted 
                    ? 'instrument-panel-accent bg-[#fffdfb]' 
                    : 'instrument-panel'
                }`}>
                  
                  {/* Screws */}
                  <div className="absolute top-2 left-2 w-1 h-1 rounded-full border border-slate-300 bg-slate-100"><div className="w-[2px] h-[1px] bg-slate-400 rotate-45" /></div>
                  <div className="absolute top-2 right-2 w-1 h-1 rounded-full border border-slate-300 bg-slate-100"><div className="w-[2px] h-[1px] bg-slate-450 -rotate-45" /></div>

                  {/* Highlight bar */}
                  {isHighlighted && (
                    <div className="font-mono text-[8px] font-bold text-brand-orange flex items-center space-x-1.5 mb-3 bg-amber-50 border border-brand-orange/20 px-2 py-0.5 rounded-sm w-fit uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-ping" />
                      <span>CURRENT_PROGRAM // ACTIVE_NODES</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      {/* Technical Period */}
                      <span className="font-mono text-[10px] font-bold text-slate-450 block">
                        CALENDAR_YEAR // {edu.period}
                      </span>
                      
                      {/* Degree title */}
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight font-sans mt-1">
                        {edu.degree}
                      </h3>
                      
                      {/* College */}
                      <p className="text-xs text-slate-500 font-sans mt-0.5">
                        {edu.institution}
                      </p>
                    </div>

                    {/* Score / Grade */}
                    <div className="shrink-0">
                      <span className={`font-mono text-xs font-bold px-3 py-1.5 rounded-sm border ${
                        isHighlighted 
                          ? 'text-brand-orange border-brand-orange/20 bg-amber-50/20' 
                          : 'text-slate-500 border-slate-200 bg-slate-50'
                      }`}>
                        {edu.grade}
                      </span>
                    </div>
                  </div>

                  {/* Calibration details bottom */}
                  <div className="mt-6 pt-3 border-t border-[#e2e0d7]/70 font-mono text-[8px] text-slate-400 flex justify-between">
                    <span>STAGE_STATUS // STABLE</span>
                    <span>REF // {edu.id.toUpperCase()}_AUDIT</span>
                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
