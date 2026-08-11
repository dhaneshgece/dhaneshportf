import React from 'react';
import { portfolioData } from '../data/portfolio';

// Inventory item card design
const InventoryItem = ({ name, note }) => {
  return (
    <div className="bg-[#faf9f6] border border-[#cbd5e1] rounded-sm px-3.5 py-2.5 flex justify-between items-center font-mono text-[10px] hover:border-brand-orange hover:bg-amber-50/20 transition-all">
      <span className="text-slate-800 font-bold">
        PART_NO // {name.toUpperCase()}
      </span>
      <span className={`text-[8px] font-bold tracking-wider px-1.5 py-0.5 rounded-sm border ${
        note 
          ? 'text-brand-orange bg-amber-50 border-brand-orange/20' 
          : 'text-slate-500 bg-slate-100 border-slate-200'
      }`}>
        {note ? note.toUpperCase() : 'VERIFIED'}
      </span>
    </div>
  );
};

export default function Skills() {
  const { skills } = portfolioData;

  const categories = [
    { id: 'programming', label: 'PROGRAMMING', items: skills.programming },
    { id: 'web', label: 'WEB TECHNOLOGIES', items: skills.web },
    { id: 'tools', label: 'ENGINEERING TOOLS', items: skills.tools },
    { id: 'ide', label: 'IDE & ENVIRONMENT', items: skills.ide }
  ];

  return (
    <section id="skills" className="relative py-20 bg-[#faf9f6] text-slate-800 border-t border-[#e2e0d7]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <span className="font-mono text-xs font-bold text-brand-orange tracking-widest">
            05 / TECHNICAL STACK
          </span>
          <div className="h-[1px] w-12 bg-brand-orange mt-2" />
        </div>

        {/* Inventory Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="instrument-panel p-5 rounded-sm bg-[#fcfbfa] flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="border-b border-[#e2e0d7] pb-3 mb-4 font-mono text-[9px] font-bold text-slate-500">
                  SECTION // {cat.label}
                </div>

                {/* Items Stack */}
                <div className="space-y-2">
                  {cat.items.map((item, idx) => (
                    <InventoryItem 
                      key={idx}
                      name={item.name}
                      note={item.note}
                    />
                  ))}
                </div>
              </div>

              {/* Card Footer tags */}
              <div className="mt-8 pt-3 border-t border-[#e2e0d7]/70 text-[8px] font-mono text-slate-400">
                AUDIT_REF // {cat.id.toUpperCase()}_STAMP
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
