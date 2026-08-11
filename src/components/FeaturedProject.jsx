import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

// Custom inline SVG Github Icon to avoid Lucide exports error
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function FeaturedProject() {
  const project = portfolioData.featuredProject;
  const [activeTab, setActiveTab] = useState('problem');

  const tabKeys = ['problem', 'approach', 'technology', 'result'];

  return (
    <section id="projects" className="relative py-20 bg-[#faf9f6] text-slate-800 border-t border-[#e2e0d7] engineering-grid">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <span className="font-mono text-xs font-bold text-brand-orange tracking-widest">
            03 / FEATURED PROJECT
          </span>
          <div className="h-[1px] w-12 bg-brand-orange mt-2" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Project description & Specs */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-[9px] font-bold text-slate-400 bg-slate-100 border border-[#e2e0d7] px-2.5 py-0.5 rounded-sm">
                PROJECT_SPEC // OPTICAL_SENSOR
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                {project.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-sans">
                {project.description}
              </p>
            </div>

            {/* Spec Sheet Table */}
            <div className="border border-[#e2e0d7] rounded-sm overflow-hidden bg-[#fcfbfa]">
              <div className="bg-[#f1efe6] border-b border-[#e2e0d7] px-4 py-2 font-mono text-[9px] font-bold text-slate-500">
                SYSTEM SPECIFICATIONS
              </div>
              <div className="divide-y divide-[#e2e0d7] font-mono text-[11px] px-4">
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold">TYPE</span>
                  <span className="col-span-2 text-slate-800 font-semibold">{project.specs.type}</span>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold">CONTROLLER</span>
                  <span className="col-span-2 text-slate-800 font-semibold">{project.specs.controller}</span>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold">SENSING</span>
                  <span className="col-span-2 text-slate-800 font-semibold">{project.specs.sensing}</span>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <span className="text-slate-400 font-bold">APPLICATION</span>
                  <span className="col-span-2 text-slate-800 font-semibold">{project.specs.application}</span>
                </div>
              </div>
            </div>

            {/* Technology Stamps (Monochrome) */}
            <div className="space-y-2">
              <span className="font-mono text-[9px] font-bold text-slate-400 block uppercase">INVENTORY_TAGS</span>
              <div className="flex flex-wrap gap-1.5">
                {project.highlights.map((tag, idx) => (
                  <span 
                    key={idx} 
                    className="font-mono text-[9px] font-bold text-slate-600 bg-slate-100 border border-[#cbd5e1] px-2 py-0.5 rounded-sm uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex items-center space-x-4 pt-2">
              <a 
                href={project.links.project}
                className="px-5 py-2.5 bg-brand-orange hover:bg-brand-orange-light text-white font-mono text-xs font-bold tracking-widest transition-all hover:shadow-[0_4px_10px_rgba(217,119,6,0.2)] flex items-center space-x-2"
              >
                <span>VIEW PROJECT</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a 
                href={`https://github.com/${project.links.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-[#cbd5e1] hover:border-slate-500 bg-[#fcfbfa] text-slate-700 font-mono text-xs font-bold tracking-widest transition-all flex items-center space-x-2"
              >
                <GithubIcon className="h-3.5 w-3.5 text-slate-650" />
                <span>GITHUB REPO</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Pipeline Schematic */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-full max-w-[480px] bg-[#fcfbfa] border border-[#e2e0d7] rounded-sm p-6 shadow-sm relative">
              
              {/* Screws */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1 h-[1px] bg-slate-400 rotate-45" /></div>
              <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1 h-[1px] bg-slate-450 -rotate-45" /></div>
              <div className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1 h-[1px] bg-slate-450 -rotate-45" /></div>
              <div className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center"><div className="w-1 h-[1px] bg-slate-450 rotate-45" /></div>

              {/* Panel label */}
              <div className="border-b border-[#e2e0d7] pb-3 mb-6 font-mono text-[9px] font-bold text-slate-500 text-center">
                OPTICAL INTERFACE &amp; SIGNAL PIPELINE SCHEMATIC
              </div>

              {/* Schematic vertical layout */}
              <div className="flex flex-col items-center space-y-2 relative">
                
                {/* SVG line overlay for trace pulse */}
                <div className="absolute inset-y-0 w-[1px] bg-[#e2e0d7] pointer-events-none" />
                
                {project.pipeline.map((step, idx) => {
                  const isLast = idx === project.pipeline.length - 1;
                  return (
                    <React.Fragment key={idx}>
                      
                      {/* Step block */}
                      <div className="w-full flex items-center justify-center z-10 relative">
                        <div className="w-5/6 bg-[#faf9f6] border border-[#cbd5e1] hover:border-brand-orange px-4 py-2.5 rounded-sm flex items-center justify-between text-left group transition-colors">
                          <div className="flex items-center space-x-3">
                            <span className="font-mono text-[9px] font-bold text-slate-450 bg-slate-100 border border-[#e2e0d7] px-1.5 py-0.5 rounded-sm">
                              0{idx + 1}
                            </span>
                            <span className="font-mono text-[10px] font-bold text-slate-800 tracking-wider">
                              {step}
                            </span>
                          </div>
                          
                          {/* Mini voltage status tag */}
                          <span className="font-mono text-[8px] text-slate-400 group-hover:text-brand-orange transition-colors">
                            {idx === 0 && "IN_SITU_H2O"}
                            {idx === 1 && "650NM_EMISSION"}
                            {idx === 2 && "OPTICAL_RX"}
                            {idx === 3 && "ADC_GAIN_V"}
                            {idx === 4 && "CORE_FIRMWARE"}
                            {idx === 5 && "DIGITAL_FILTER"}
                            {idx === 6 && "UART_MQTT_TX"}
                          </span>
                        </div>
                      </div>

                      {/* Connecting spacer and animated dot */}
                      {!isLast && (
                        <div className="h-5 flex items-center justify-center relative w-full">
                          {/* Pulsing signal dot travelling down trace line */}
                          <motion.div 
                            className="absolute h-1.5 w-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(217,119,6,0.6)]"
                            animate={{
                              y: [-12, 12],
                              opacity: [0, 1, 0]
                            }}
                            transition={{
                              duration: 2.2,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: idx * 0.3
                            }}
                          />
                        </div>
                      )}

                    </React.Fragment>
                  );
                })}

              </div>

              {/* Bottom diagnostics */}
              <div className="border-t border-[#e2e0d7] pt-2.5 mt-6 font-mono text-[8px] text-slate-400 text-center">
                SIGNAL_INTEGRITY: 100% // STATUS: STABLE
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
