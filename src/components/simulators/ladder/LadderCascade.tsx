import { useState } from 'react';
import { LADDER_PROMPTS } from '../../../data/benchmarkLogs';
import { HonestLimitationCallout } from '../../common/HonestLimitationCallout';
import { ArrowDown, DollarSign, Clock } from 'lucide-react';
import { soundEngine } from '../../../hooks/useAudioHaptics';

export function LadderCascade() {
  const [selectedPromptId, setSelectedPromptId] = useState<string>('prompt_2');
  const currentPrompt = LADDER_PROMPTS.find((p) => p.id === selectedPromptId) || LADDER_PROMPTS[0];

  const handleSelect = (id: string) => {
    setSelectedPromptId(id);
    soundEngine.click(1100);
  };

  return (
    <div className="space-y-8 font-mono">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E7E1D8]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-serif font-bold text-[#1C1917]">
              llm-ladder: Adaptive Prompt Cascade
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
              -71.4% COST REDUCTION
            </span>
          </div>
          <p className="text-xs text-[#78716C] mt-1 font-sans">
            Route prompts to local models first; escalate only when self-consistency majority vote fails.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD] font-semibold">
            SPEEDUP: 4.8x FASTER
          </span>
          <span className="px-3 py-1 rounded-full text-xs bg-[#FAF8F5] text-[#1C1917] border border-[#E7E1D8]">
            AGREEMENT: 98.4%
          </span>
        </div>
      </div>

      {/* Prompt Entropy Selector */}
      <div className="space-y-2 text-xs">
        <span className="text-[#78716C] text-[11px] uppercase tracking-wider block font-bold">
          SELECT PROMPT COMPLEXITY LEVEL:
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {LADDER_PROMPTS.map((p) => {
            const isSelected = p.id === selectedPromptId;
            return (
              <button
                key={p.id}
                onClick={() => handleSelect(p.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? 'bg-white border-[#1C1917] shadow-md -translate-y-0.5 font-bold'
                    : 'bg-[#FAF8F5] border-[#E7E1D8] text-[#78716C] hover:text-[#1C1917]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[#1C1917] uppercase text-xs">
                    {p.complexity}
                  </span>
                  <span className="text-[10px] text-[#0284C7] bg-[#E0F2FE] px-2 py-0.5 rounded-full">
                    Settles @ Tier {p.finalSettledTier}
                  </span>
                </div>
                <p className="text-[11px] text-[#57534E] truncate font-sans">
                  "{p.prompt}"
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Cascade Ladder */}
      <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8] space-y-4">
        <div className="flex items-center justify-between text-xs text-[#78716C] border-b border-[#E7E1D8] pb-2">
          <span className="font-bold text-[#1C1917]">CASCADE DECISION GRAPH</span>
          <span>CUMULATIVE DOLLAR SAVINGS: <strong className="text-[#059669]">{currentPrompt.totalCostSavedPercent}%</strong></span>
        </div>

        <div className="space-y-3">
          {currentPrompt.tiers.map((tier, idx) => {
            const isSettled = tier.status === 'settled';
            const isEscalated = tier.status === 'escalated';

            return (
              <div key={idx} className="relative">
                <div
                  className={`p-4 rounded-xl border transition-all ${
                    isSettled
                      ? 'bg-white border-[#059669] shadow-sm'
                      : isEscalated
                      ? 'bg-white border-[#D97706]'
                      : 'bg-white/40 border-[#E7E1D8] opacity-50'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#1C1917] text-white font-bold text-[10px]">
                        TIER {tier.tierNumber}
                      </span>
                      <span className="text-[#1C1917] font-bold">{tier.model}</span>
                      <span className="text-[#78716C] text-[11px]">({tier.runtime})</span>
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      <span className="flex items-center gap-1 text-[#059669] font-bold">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span>${tier.costUsd.toFixed(4)}</span>
                      </span>
                      <span className="flex items-center gap-1 text-[#0284C7]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{tier.latencySec.toFixed(2)}s</span>
                      </span>
                      <span
                        className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] ${
                          isSettled
                            ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]'
                            : isEscalated
                            ? 'bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A]'
                            : 'bg-[#F4EFE6] text-[#78716C]'
                        }`}
                      >
                        {tier.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {tier.output && (
                    <div className="mt-2 text-xs p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E1D8]">
                      <span className="text-[#78716C] block text-[10px] mb-0.5 uppercase font-bold">
                        {isSettled ? 'VERIFIED RESPONSE' : 'DIVERGENCE LOG'}
                      </span>
                      <span className={isSettled ? 'text-[#059669] font-semibold' : 'text-[#D97706]'}>
                        {tier.output}
                      </span>
                    </div>
                  )}
                </div>

                {/* Downward Arrow */}
                {idx < currentPrompt.tiers.length - 1 && isEscalated && (
                  <div className="flex justify-center my-1 text-[#D97706]">
                    <ArrowDown className="w-4 h-4 animate-bounce" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <HonestLimitationCallout
        edgeCase="Chain-of-thought mathematical reasoning where step order differs but final integer answers match."
        impact="Exact string comparison gates can falsely flag agreement failure, triggering unnecessary cloud escalation."
        mitigationOrStatus="AST-based and regex-normalized answer extractors normalize final tokens before agreement comparison."
      />
    </div>
  );
}

export default LadderCascade;
