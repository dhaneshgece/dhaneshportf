import React from 'react';
import { portfolioData } from '../data/portfolio';

export default function FocusAreas() {
  const { focusAreas } = portfolioData;

  // We assign asymmetric grid spans: Card 1 (7 cols), Card 2 (5 cols), Card 3 (5 cols), Card 4 (7 cols)
  const gridSpans = [
    'lg:col-span-7 md:col-span-6',
    'lg:col-span-5 md:col-span-6',
    'lg:col-span-5 md:col-span-6',
    'lg:col-span-7 md:col-span-6'
  ];

  return (
    <section id="focus" className="relative py-20 bg-[#faf9f6] text-slate-800 border-t border-[#e2e0d7]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <span className="font-mono text-xs font-bold text-brand-orange tracking-widest">
            02 / ENGINEERING FOCUS
          </span>
          <div className="h-[1px] w-12 bg-brand-orange mt-2" />
        </div>

        {/* Asymmetric Control Panel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {focusAreas.map((area, index) => (
            <div
              key={area.num}
              className={`${gridSpans[index]} instrument-panel p-6 rounded-sm relative flex flex-col justify-between group hover:border-brand-orange transition-colors duration-250`}
            >
              {/* Screw details */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full border border-slate-300 bg-slate-100 flex items-center justify-center"><div className="w-[4px] h-[1px] bg-slate-400 rotate-45" /></div>
              <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full border border-slate-300 bg-slate-100 flex items-center justify-center"><div className="w-[4px] h-[1px] bg-slate-450 -rotate-45" /></div>
              
              <div>
                {/* Asymmetric Slot Number & Name */}
                <div className="flex justify-between items-baseline border-b border-[#e2e0d7] pb-3 mb-6 font-mono">
                  <span className="text-[10px] font-bold text-slate-400">UNIT // SLOT_{area.num}</span>
                  <span className="text-xs font-bold text-brand-orange font-mono">[{area.num}]</span>
                </div>

                <h3 className="text-xl font-bold font-sans text-slate-900 mb-6 uppercase tracking-tight">
                  {area.title}
                </h3>

                {/* Bullets represented as technical parameters */}
                <ul className="space-y-3.5 font-mono text-[11px] text-slate-600">
                  {area.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-center space-x-2.5">
                      <span className="text-brand-orange text-[9px]">⊳</span>
                      <span className="text-slate-450 uppercase text-[9px] font-bold">VAL_{bIdx + 1}:</span>
                      <span className="text-slate-800 font-medium">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Status footer for each slot card */}
              <div className="mt-8 pt-3 border-t border-[#e2e0d7]/70 flex items-center justify-between font-mono text-[8px] text-slate-400">
                <span>MODULE // OK</span>
                <span className="group-hover:text-brand-orange transition-colors">IO_CONNECTED ➔</span>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
