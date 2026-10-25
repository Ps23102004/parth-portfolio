import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { soundEngine } from '../../hooks/useAudioHaptics';
import { Terminal } from 'lucide-react';

interface IncidentCase {
  id: string;
  project: string;
  discipline: string;
  expectation: {
    statement: string;
    projectedMetric: string;
    architectureHypothesis: string;
  };
  reality: {
    rootCause: string;
    incidentLog: string;
    actualMetric: string;
    patchApplied: string;
  };
}

const INCIDENTS: IncidentCase[] = [
  {
    id: 'cutroom-pts',
    project: 'Cutroom Video Engine',
    discipline: 'Rust & Concurrency',
    expectation: {
      statement: 'Lock-free Tokio ring buffers will handle audio resample interpolation concurrently without UI jitter.',
      projectedMetric: 'Frame Budget: <8.33ms (120 FPS) | Zero audio buffer underflows',
      architectureHypothesis: 'Multi-threaded Rayon AVX2 pipeline with zero-copy shared ring buffers across audio and video tracks.',
    },
    reality: {
      rootCause: 'Mixed sample-rate audio clips (44.1kHz on 48kHz timeline) caused resampler clock drift against the video display refresh.',
      incidentLog: '[WARN] RingBuffer: clock skew delta +2.4ms detected. Presentation timestamp jitter forced audio worker refill barrier.',
      actualMetric: 'P99 Latency: Spiked to 10.8ms during mixed-rate scrub trials.',
      patchApplied: 'Hard gate at import: Timelines explicitly reject mismatched audio sample rates instead of silent dynamic interpolation.',
    },
  },
  {
    id: 'same-flat-textures',
    project: 'same Local Visual Retrieval',
    discipline: 'PyTorch & Computer Vision',
    expectation: {
      statement: 'Two-stage DINOv2 + SIFT/RANSAC pipeline will deliver high recall across all everyday household objects.',
      projectedMetric: 'Adversarial FAR: 0.00% | Recall: >90% across full dataset',
      architectureHypothesis: 'DINOv2 global image embeddings retrieve candidates; SIFT/RANSAC filters lookalikes via homography.',
    },
    reality: {
      rootCause: 'SIFT keypoint extraction starves on textureless, solid-color surfaces (e.g. plain ceramic mugs or minimalist matte boxes).',
      incidentLog: 'cv2.SIFT_create(): Only 4 keypoints detected in bounding crop (minimum 6 required for affine consensus).',
      actualMetric: 'Recall dropped to 41.1% on smooth monochrome objects despite high semantic DINOv2 cosine similarity (0.84).',
      patchApplied: 'Return explicit "Insufficient local keypoints for geometric proof" rather than hallucinating false accept matches.',
    },
  },
  {
    id: 'ladder-cot',
    project: 'llm-ladder Router',
    discipline: 'LLM Evaluation & Infra',
    expectation: {
      statement: 'N=3 majority vote self-consistency gate will accurately detect prompt difficulty and avoid cloud escalation.',
      projectedMetric: 'Cloud Escalation: <15% of queries | Cost reduction: -75%',
      architectureHypothesis: 'If 3 local model samples agree on the answer, settle immediately; otherwise cascade upward.',
    },
    reality: {
      rootCause: 'Exact string equality checks falsely flagged Chain-of-Thought reasoning where intermediate steps differed but final answers matched.',
      incidentLog: '[CASCADE] String inequality on reasoning preamble: Escalating $0.00 local MLX query to paid Cloud Tier ($0.045).',
      actualMetric: 'False escalation rate: 34% on multi-step arithmetic reasoning queries.',
      patchApplied: 'Integrated AST answer normalization and regex extractors to compare only final canonical boxed answers.',
    },
  },
];

export const ExpectationRealityToggle: React.FC = () => {
  const [mode, setMode] = useState<'expectation' | 'reality'>('expectation');
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const activeCase = INCIDENTS[activeIdx];

  const handleToggle = (newMode: 'expectation' | 'reality') => {
    setMode(newMode);
    soundEngine.click(newMode === 'reality' ? 950 : 1300);
  };

  const handleSelectCase = (idx: number) => {
    setActiveIdx(idx);
    soundEngine.tick(800 + idx * 100);
  };

  return (
    <section className="py-24 relative bg-[#F4EFE6] border-y border-[#E7E1D8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Header with Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E7E1D8]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E7E1D8] text-xs font-mono text-[#FF5722] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722]" />
              <span>FIELD NOTES & POST-MORTEMS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1917]">
              The Parts That Didn't Work.
            </h2>
            <p className="text-xs font-mono text-[#78716C] max-w-lg">
              Engineering maturity is defined by how you document failures. Inspect real battle scars and root causes.
            </p>
          </div>

          {/* Tactile Pill Toggle Switch */}
          <div className="relative flex items-center bg-[#EDE6DA] p-1.5 rounded-full border border-[#E7E1D8] shadow-inner">
            <button
              onClick={() => handleToggle('expectation')}
              className={`relative z-10 px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors duration-200 select-none ${
                mode === 'expectation' ? 'text-[#1C1917] font-bold' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              What I Expected
            </button>
            <button
              onClick={() => handleToggle('reality')}
              className={`relative z-10 px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-colors duration-200 select-none ${
                mode === 'reality' ? 'text-white font-bold' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              What Broke in Production
            </button>

            {/* Sliding Pill Indicator */}
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 32 }}
              className={`absolute top-1.5 bottom-1.5 rounded-full ${
                mode === 'expectation'
                  ? 'left-1.5 right-[50%] bg-white shadow-[0_2px_10px_rgba(28,25,23,0.1)] border border-[#E7E1D8]'
                  : 'left-[50%] right-1.5 bg-[#FF5722] shadow-[0_2px_12px_rgba(255,87,34,0.35)]'
              }`}
            />
          </div>
        </div>

        {/* Incident Selectors */}
        <div className="flex flex-wrap gap-2.5 font-mono text-xs">
          {INCIDENTS.map((inc, i) => (
            <button
              key={inc.id}
              onClick={() => handleSelectCase(i)}
              className={`px-4 py-2 rounded-xl border transition-all ${
                activeIdx === i
                  ? 'bg-[#1C1917] text-white border-[#1C1917] shadow-sm font-bold'
                  : 'bg-white text-[#78716C] border-[#E7E1D8] hover:border-[#1C1917]/30 hover:text-[#1C1917]'
              }`}
            >
              <span>{inc.project}</span>
              <span className="text-[10px] text-[#A8A29E] ml-2 font-normal">({inc.discipline})</span>
            </button>
          ))}
        </div>

        {/* Dynamic Transition Frame */}
        <div className="min-h-[290px] relative">
          <AnimatePresence mode="wait">
            {mode === 'expectation' ? (
              <motion.div
                key="expectation"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 14 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl bg-white border border-[#E7E1D8] p-8 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
                  <span className="font-semibold text-[#0284C7] uppercase tracking-wider">
                    Intended Architecture & Hypothesis
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-serif text-[#1C1917] leading-relaxed">
                  "{activeCase.expectation.statement}"
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono pt-4 border-t border-[#F4EFE6]">
                  <div>
                    <span className="text-[10px] text-[#78716C] uppercase block mb-0.5">Projected Target</span>
                    <span className="text-[#1C1917] font-semibold">{activeCase.expectation.projectedMetric}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#78716C] uppercase block mb-0.5">Topology</span>
                    <span className="text-[#1C1917] font-semibold">{activeCase.expectation.architectureHypothesis}</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="reality"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 14 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl bg-[#1C1917] border border-[#FF5722]/30 p-8 text-white shadow-2xl space-y-4"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5722] animate-pulse" />
                    <span className="font-semibold text-[#FF5722] uppercase tracking-wider">
                      Failure Trigger & Production Trace
                    </span>
                  </div>
                  <span className="text-[#78716C]">SEV_1_REPORT</span>
                </div>

                {/* Crash Dump / Trace Box */}
                <div className="bg-black/60 rounded-xl p-4 font-mono text-xs text-[#E0F2FE] border border-white/10 overflow-x-auto">
                  <div className="flex items-center gap-2 text-[#78716C] mb-1.5 text-[10px]">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>DIAGNOSTIC TRACE:</span>
                  </div>
                  <code>{activeCase.reality.incidentLog}</code>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono pt-2">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-[#78716C] uppercase block mb-1">Root Cause</span>
                    <span className="text-[#CBD5E1] leading-relaxed">{activeCase.reality.rootCause}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FF5722]/10 border border-[#FF5722]/30">
                    <span className="text-[10px] text-[#FF5722] uppercase block mb-1 font-bold">Field Patch Deployed</span>
                    <span className="text-[#FAF8F5] leading-relaxed">{activeCase.reality.patchApplied}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default ExpectationRealityToggle;
