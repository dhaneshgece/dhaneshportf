import React from 'react';
import { portfolioData } from '../data/portfolio';

export default function About() {
  const { college } = portfolioData.personalInfo;
  const beEdu = portfolioData.education.find(e => e.id === 'be');

  return (
    <section id="about" className="relative py-20 bg-[#faf9f6] text-slate-800 border-t border-[#e2e0d7] engineering-grid">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-12">
          <span className="font-mono text-xs font-bold text-brand-orange tracking-widest">
            01 / ABOUT
          </span>
          <div className="h-[1px] w-12 bg-brand-orange mt-2" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
              Engineer in Progress.
            </h2>
            
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans max-w-xl">
              I am pursuing B.E. Electronics and Communication Engineering at Sri Eshwar College of Engineering, with interests in embedded systems, IoT, sensor interfacing and software development.
            </p>

            <p className="text-sm text-slate-500 leading-relaxed font-sans max-w-xl">
              My core studies focus on the fundamentals of electronic circuits, firmware engineering, and signal conditioning. I enjoy bridging the gap between hardware sensors and front-end user dashboards, engineering connected devices that gather and process environmental telemetry with minimal overhead.
            </p>
          </div>

          {/* Right Spec Panel (Digital Instrument Panel layout) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="instrument-panel-accent p-6 rounded-sm relative overflow-hidden">
              
              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[#faf9f6]/40 pointer-events-none" />

              {/* Panel Header */}
              <div className="flex justify-between items-center border-b border-[#e2e0d7] pb-3 mb-6 font-mono text-[8px] font-bold text-slate-500">
                <span>SYSTEM_CHECK // SPEC_SHEET_V1</span>
                <span className="text-brand-orange">● ACTIVE</span>
              </div>

              {/* Specification Parameters */}
              <div className="space-y-4 font-mono text-xs">
                
                {/* Degree */}
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">DEGREE</span>
                  <span className="text-sm font-bold text-slate-800">{beEdu.degree}</span>
                </div>

                {/* Institution */}
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">INSTITUTION</span>
                  <span className="text-sm font-bold text-slate-800">{beEdu.institution}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* CGPA */}
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">CGPA</span>
                    <span className="text-sm font-bold text-brand-orange">{beEdu.grade.split(' ')[1] || '7.4'}</span>
                  </div>

                  {/* Period */}
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">PERIOD</span>
                    <span className="text-sm font-bold text-slate-800">{beEdu.period}</span>
                  </div>
                </div>

              </div>

              {/* Calibration details at the bottom of the card */}
              <div className="mt-8 pt-4 border-t border-[#e2e0d7] font-mono text-[8px] text-slate-400 flex justify-between">
                <span>CALIBRATION: PASSED</span>
                <span>ECE_AUDIT // OK</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
