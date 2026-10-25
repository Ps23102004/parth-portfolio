import { EXPERIENCE_ITEMS } from '../../data/experienceData';
import { Calendar, MapPin, CheckCircle } from 'lucide-react';

export function ExperienceTimeline() {
  return (
    <div className="space-y-6">
      {EXPERIENCE_ITEMS.map((item) => (
        <div key={item.id} className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E7E1D8] shadow-sm space-y-4 font-mono">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#F4EFE6]">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#1C1917]">
                {item.role}
              </h3>
              <p className="text-xs font-mono text-[#FF5722] font-semibold mt-0.5">
                {item.organization}
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-[#78716C]">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{item.period}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{item.location}</span>
              </span>
            </div>
          </div>

          {/* Highlights List */}
          <ul className="space-y-2.5 text-xs text-[#57534E] font-sans">
            {item.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#059669] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Verifiable Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 font-mono text-xs">
            {item.verifiableMetrics.map((vm, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
                <span className="text-[10px] text-[#78716C] block truncate">{vm.label}</span>
                <span className="text-xs font-bold text-[#1C1917] tabular-nums mt-0.5 block">
                  {vm.value}
                </span>
              </div>
            ))}
          </div>

          {/* Skill Tags */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#F4EFE6]">
            {item.skills.map((skill) => (
              <span key={skill} className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#FAF8F5] text-[#57534E] border border-[#E7E1D8]">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExperienceTimeline;
