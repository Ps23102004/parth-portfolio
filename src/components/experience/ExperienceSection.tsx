import { HandshakeEvalMatrix } from './HandshakeEvalMatrix';
import { ExperienceTimeline } from './ExperienceTimeline';
import { EducationCard } from './EducationCard';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative bg-warm-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

        {/* Section Header */}
        <div className="space-y-3 pb-6 border-b border-[#E7E1D8]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-mono text-[#059669] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            <span>BENCHMARK HARNESSES & EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1917]">
            Engineering Practice & Credentials.
          </h2>
          <p className="text-sm font-mono text-[#78716C] max-w-2xl leading-relaxed">
            From benchmarking coding agents under deterministic Linux cgroups to edge perception engineering and undergraduate computer science.
          </p>
        </div>

        {/* Handshake AI Highlight */}
        <HandshakeEvalMatrix />

        {/* Timeline & Education Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h3 className="text-xs font-mono text-[#78716C] uppercase tracking-wider font-bold">
              Career & Engineering Leadership History
            </h3>
            <ExperienceTimeline />
          </div>

          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-xs font-mono text-[#78716C] uppercase tracking-wider font-bold">
              Academic Formation
            </h3>
            <EducationCard />
          </div>
        </div>

      </div>
    </section>
  );
}

export default ExperienceSection;
