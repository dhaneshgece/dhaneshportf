import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Certification() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="relative py-20 bg-[#faf9f6] text-slate-800 border-t border-[#e2e0d7]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12 items-center text-center">
          <span className="font-mono text-xs font-bold text-brand-orange tracking-widest">
            08 / CERTIFICATION
          </span>
          <div className="h-[1px] w-12 bg-brand-orange mt-2" />
        </div>

        {/* Certificate Card Container */}
        <div className="max-w-xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-[#fcfbfa] border border-[#e2e0d7] p-8 rounded-sm relative overflow-hidden group hover:border-brand-orange transition-colors"
            >
              {/* Official Technical Drawing Margin Lines */}
              <div className="absolute top-2.5 left-2.5 right-2.5 bottom-2.5 border border-[#e2e0d7]/85 rounded-sm pointer-events-none" />
              
              {/* Screws */}
              <div className="absolute top-1.5 left-1.5 w-1 h-1 rounded-full border border-slate-300 bg-slate-100" />
              <div className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full border border-slate-300 bg-slate-100" />
              
              {/* Layout Content */}
              <div className="text-center pt-4 pb-2 space-y-4">
                
                {/* Central Stamp Shield */}
                <div className="mx-auto p-3 bg-amber-50 border border-brand-orange/20 rounded-full w-fit text-brand-orange">
                  <Award className="h-6 w-6" />
                </div>
                
                {/* Certificate description text */}
                <div className="space-y-1.5">
                  <span className="font-mono text-[9px] font-bold text-slate-400 block uppercase">
                    OFFICIAL_CERTIFICATE_RECORD
                  </span>
                  <h3 className="text-xl font-bold font-mono text-slate-900 tracking-tight px-4 leading-snug">
                    {cert.title}
                  </h3>
                  <span className="font-mono text-[10px] text-slate-500 font-semibold block">
                    COMPILATION_YEAR // {cert.year}
                  </span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto font-sans">
                  Validated implementation of responsive frontends, RESTful APIs, data persistence, and secure server-side logic in production-ready Node frameworks.
                </p>

                {/* Mock stamp signature field */}
                <div className="pt-3">
                  <span className="text-[9px] font-mono text-slate-450 bg-slate-100 border border-[#e2e0d7] px-3.5 py-1.5 rounded-sm">
                    ISSUER // MERN_STACK_STAMP // 2026
                  </span>
                </div>

                {/* Certificate Action button */}
                <div className="pt-4 flex justify-center">
                  <a 
                    href="YOUR_CERTIFICATE_URL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-brand-orange hover:bg-brand-orange-light text-white font-mono text-xs font-bold tracking-widest transition-all hover:shadow-[0_4px_10px_rgba(217,119,6,0.2)] flex items-center space-x-2"
                  >
                    <span>VIEW CERTIFICATE</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

              </div>

              {/* Blueprint diagnostic codes */}
              <div className="absolute bottom-4 left-4 text-[8px] font-mono text-slate-400">STATE: VALIDATED</div>
              <div className="absolute bottom-4 right-4 text-[8px] font-mono text-slate-400">REF: MERN_CR_738</div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
