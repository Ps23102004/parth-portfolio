import { SKILL_CATEGORIES } from '../../data/experienceData';
import { CheckCircle2 } from 'lucide-react';

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative bg-[#F4EFE6] border-t border-[#E7E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Section Header */}
        <div className="space-y-3 pb-6 border-b border-[#E7E1D8]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E7E1D8] text-xs font-mono text-[#0284C7] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
            <span>OPERATIONAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1917]">
            Technical Depth & Toolchains.
          </h2>
          <p className="text-sm font-mono text-[#78716C] max-w-xl">
            Categorized by actual implementation depth across low-level kernels, inference runtimes, and verified toolchains.
          </p>
        </div>

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="p-7 rounded-3xl bg-white border border-[#E7E1D8] shadow-sm space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#F4EFE6]">
                  <h3 className="text-xl font-serif font-bold text-[#1C1917]">
                    {cat.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FAF8F5] text-[#78716C] border border-[#E7E1D8]">
                    {cat.badge}
                  </span>
                </div>

                <p className="text-xs text-[#78716C] font-mono leading-relaxed">
                  {cat.description}
                </p>

                <div className="space-y-3 pt-2">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] font-mono text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#1C1917] flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                          <span>{skill.name}</span>
                        </span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          skill.depth === 'Production'
                            ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]'
                            : 'bg-white text-[#78716C] border border-[#E7E1D8]'
                        }`}>
                          {skill.depth}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#78716C] pl-5 leading-relaxed font-sans">
                        {skill.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
