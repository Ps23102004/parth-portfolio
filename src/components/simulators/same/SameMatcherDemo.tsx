import { useState } from 'react';
import { SAME_TEST_CASES } from '../../../data/benchmarkLogs';
import { HomographyCanvas } from './HomographyCanvas';
import { DualGateMeter } from './DualGateMeter';
import { HonestLimitationCallout } from '../../common/HonestLimitationCallout';
import { ShieldCheck } from 'lucide-react';
import { soundEngine } from '../../../hooks/useAudioHaptics';

export function SameMatcherDemo() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>('test_b');
  const currentCase = SAME_TEST_CASES.find((c) => c.id === selectedCaseId) || SAME_TEST_CASES[0];

  const handleSelectCase = (id: string) => {
    setSelectedCaseId(id);
    soundEngine.click(id === 'test_b' ? 900 : 1300);
  };

  return (
    <div className="space-y-8 font-mono">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E7E1D8]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-serif font-bold text-[#1C1917]">
              same: Sub-Second Visual Retrieval
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
              0.00% FALSE ACCEPT RATE
            </span>
          </div>
          <p className="text-xs text-[#78716C] mt-1 font-sans">
            Two-stage retrieval: Global DINOv2 vector recall + SIFT/RANSAC geometric homography verification.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD] font-semibold">
            HNSW: &lt;11.8ms
          </span>
          <span className="px-3 py-1 rounded-full text-xs bg-[#FAF8F5] text-[#1C1917] border border-[#E7E1D8]">
            ONNX FP16: 28.6 img/s
          </span>
        </div>
      </div>

      {/* Test Case Selection Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
        {SAME_TEST_CASES.map((tCase) => {
          const isSelected = tCase.id === selectedCaseId;
          return (
            <button
              key={tCase.id}
              onClick={() => handleSelectCase(tCase.id)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'bg-white border-[#1C1917] shadow-[0_8px_24px_rgba(28,25,23,0.08)] -translate-y-0.5 font-bold'
                  : 'bg-[#FAF8F5] border-[#E7E1D8] hover:border-[#1C1917]/20 text-[#78716C]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[#1C1917] font-bold text-xs">{tCase.title.split(':')[0]}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    tCase.verdict === 'ACCEPTED'
                      ? 'bg-[#ECFDF5] text-[#059669]'
                      : 'bg-[#FEF2F2] text-[#DC2626]'
                  }`}
                >
                  {tCase.verdict}
                </span>
              </div>
              <p className="text-[11px] text-[#78716C] leading-normal font-sans">
                {tCase.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Simulation Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Sheet Art + Homography Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <HomographyCanvas testCase={currentCase} />

          {/* Retrieval Metrics Grid */}
          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] block uppercase font-semibold">DINOv2 Cosine</span>
              <span className="text-lg font-bold text-[#0284C7] tabular-nums mt-0.5 block">
                {currentCase.dinov2CosineScore.toFixed(3)}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] block uppercase font-semibold">Raw SIFT Matches</span>
              <span className="text-lg font-bold text-[#1C1917] tabular-nums mt-0.5 block">
                {currentCase.siftRawMatches}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
              <span className="text-[10px] text-[#78716C] block uppercase font-semibold">RANSAC Inliers</span>
              <span className={`text-lg font-bold tabular-nums mt-0.5 block ${
                currentCase.verdict === 'ACCEPTED' ? 'text-[#059669]' : 'text-[#DC2626]'
              }`}>
                {currentCase.ransacInliers}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Dual Gate Logic Meter & Specimen Card */}
        <div className="lg:col-span-5 space-y-4">
          <DualGateMeter testCase={currentCase} />

          {/* Botanical optical specimen preview */}
          <div className="rounded-2xl overflow-hidden border border-[#E7E1D8] shadow-sm bg-[#FAF8F5] relative">
            <img
              src="/03-same-visual-search.png"
              alt="Optical specimen contact sheet"
              className="w-full h-36 object-cover object-center"
            />
            <div className="p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs text-[#0284C7] font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Why the Adversarial Trap Fails</span>
              </div>
              <p className="text-[#57534E] text-[11px] leading-relaxed font-sans">
                Global DINOv2 embeddings score look-alikes at high cosine similarities (0.792) due to identical silhouettes. But RANSAC affine geometry reveals that micro-features do not map to a coherent physical transform (only 3 inliers), preventing a false accept.
              </p>
            </div>
          </div>
        </div>
      </div>

      <HonestLimitationCallout
        edgeCase="Completely textureless flat-color objects (e.g. solid white mugs with no surface features)."
        impact="SIFT yields fewer than 6 keypoints, causing recall drop to 41.1% despite high semantic DINOv2 similarity."
        mitigationOrStatus="System explicitly returns 'Insufficient keypoints for geometric proof' rather than guessing."
      />
    </div>
  );
}

export default SameMatcherDemo;
