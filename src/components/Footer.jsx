import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#fcfbfa] border-t border-[#cbd5e1] py-12 text-slate-500 text-[10px] font-mono relative overflow-hidden">
      
      {/* Engineering technical grid lines */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-brand-orange/15 pointer-events-none" />
      <div className="absolute left-6 inset-y-0 w-[1px] bg-[#e2e0d7] pointer-events-none" />
      <div className="absolute right-6 inset-y-0 w-[1px] bg-[#e2e0d7] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side: Editorial & Signature details */}
        <div className="text-center md:text-left space-y-1.5">
          <div className="text-slate-800 font-bold tracking-wider text-xs">
            G. DHANESH
          </div>
          <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">
            ECE / EMBEDDED / IoT
          </div>
        </div>

        {/* Center: System Status Indicator */}
        <div className="flex items-center space-x-2 bg-[#faf9f6] border border-[#e2e0d7] px-4 py-2 rounded-sm shadow-inner">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-orange animate-pulse" />
          <span className="text-[9px] font-bold text-slate-700 tracking-wider">
            SYSTEM STATUS: ONLINE
          </span>
        </div>

        {/* Right Side: Copyright */}
        <div className="text-center md:text-right space-y-1 text-[9px] font-semibold text-slate-400">
          <div>© 2026 G. Dhanesh</div>
          <div>ENG_REV // 4.2.0</div>
        </div>

      </div>
    </footer>
  );
}
