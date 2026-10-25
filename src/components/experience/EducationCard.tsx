import { EDUCATION_DATA } from '../../data/parthProfile';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

export function EducationCard() {
  return (
    <div className="p-7 rounded-2xl bg-white border border-[#E7E1D8] shadow-sm space-y-5 font-mono">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#F4EFE6]">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#FF5722]" />
            <h3 className="text-xl font-serif font-bold text-[#1C1917]">
              {EDUCATION_DATA.institution}
            </h3>
          </div>
          <p className="text-xs font-mono text-[#0284C7] font-semibold mt-1">
            {EDUCATION_DATA.degree} · {EDUCATION_DATA.focus}
          </p>
        </div>

        <div className="text-xs text-[#78716C] sm:text-right">
          <span>{EDUCATION_DATA.period}</span>
          <span className="block text-[#059669] font-bold">GPA: {EDUCATION_DATA.gpa}</span>
        </div>
      </div>

      <div className="space-y-3 text-xs text-[#57534E] font-sans">
        {EDUCATION_DATA.highlights.map((h, idx) => (
          <div key={idx} className="flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-[#0284C7] flex-shrink-0 mt-0.5" />
            <span className="leading-relaxed">{h}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 pt-4 border-t border-[#F4EFE6] text-xs">
        {EDUCATION_DATA.memberships.map((m) => (
          <span key={m} className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E7E1D8] text-[#1C1917] flex items-center gap-1.5 font-semibold text-[11px]">
            <Award className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{m}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default EducationCard;
