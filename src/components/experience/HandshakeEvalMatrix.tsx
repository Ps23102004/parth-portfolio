import { ShieldCheck, Cpu, Database } from 'lucide-react';

export function HandshakeEvalMatrix() {
  const evalMetrics = [
    { label: 'Evaluation Harnesses', value: '4,500+ Tasks', detail: 'pass@1 and pass@5 benchmarking suites across frontier coding agents' },
    { label: 'Deterministic Timeout', value: '500ms Bound', detail: 'Linux cgroups and memory limits preventing environment escape' },
    { label: 'Pairwise DPO Pairs', value: '12,000+ Pairs', detail: 'Curated preference sets with 0.84 Cohen\'s Kappa agreement' },
    { label: 'AST Syntax Validation', value: 'Zero Contamination', detail: 'AST verification suites to detect syntax gaming and test leakage' },
  ];

  return (
    <div className="rounded-3xl p-8 bg-white border border-[#E7E1D8] shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E7E1D8]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-serif font-bold text-[#1C1917]">
              LLM Evaluation & Benchmark Systems Design
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
              HANDSHAKE AI (CONTRACT)
            </span>
          </div>
          <p className="text-xs font-mono text-[#78716C] mt-1">
            Mar 2026 — Present · High-reliability automated grading harnesses and agent benchmarking.
          </p>
        </div>

        <span className="text-xs font-mono text-[#A8A29E] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#E7E1D8]">
          100% NDA COMPLIANT SPECIFICATION
        </span>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        {evalMetrics.map((metric, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] space-y-1">
            <span className="text-[11px] text-[#78716C] uppercase block font-semibold">
              {metric.label}
            </span>
            <span className="text-xl font-bold text-[#1C1917] tabular-nums block">
              {metric.value}
            </span>
            <span className="text-xs text-[#57534E] leading-normal block">
              {metric.detail}
            </span>
          </div>
        ))}
      </div>

      {/* Architecture Deep Dive Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs font-mono">
        <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
          <div className="flex items-center gap-2 text-[#0284C7] font-bold text-xs uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>Deterministic Sandboxes</span>
          </div>
          <p className="text-[#57534E] leading-relaxed font-sans">
            Linux cgroups v2 enforce deterministic CPU quotas, strict 500ms execution ceilings, and isolated memory boundaries for testing agent-generated patches.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
          <div className="flex items-center gap-2 text-[#059669] font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Anti-Gaming AST Suites</span>
          </div>
          <p className="text-[#57534E] leading-relaxed font-sans">
            Abstract Syntax Tree (AST) validation inspects candidate submissions to detect syntax hacks, hardcoded oracle outputs, and test suite leakage.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] space-y-2">
          <div className="flex items-center gap-2 text-[#D97706] font-bold text-xs uppercase tracking-wider">
            <Database className="w-4 h-4" />
            <span>High-Reliability DPO</span>
          </div>
          <p className="text-[#57534E] leading-relaxed font-sans">
            12,000+ pairwise preference annotations verified through multi-annotator blind grading achieving 0.84 Cohen's Kappa consensus score.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HandshakeEvalMatrix;
