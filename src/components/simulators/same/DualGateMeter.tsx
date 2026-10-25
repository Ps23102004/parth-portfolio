import { SameTestCase } from '../../../types/simulators';
import { CheckCircle2, XCircle } from 'lucide-react';

interface DualGateMeterProps {
  testCase: SameTestCase;
}

export function DualGateMeter({ testCase }: DualGateMeterProps) {
  const gate1Pass = testCase.ransacInliers >= 30;
  const gate2Pass = testCase.ransacInliers >= 6 && testCase.inlierRatio >= 0.45;
  const overallAccepted = testCase.verdict === 'ACCEPTED';

  return (
    <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8] font-mono text-xs space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-[#1C1917] font-bold text-xs uppercase tracking-wider">
          Dual-Gate Consensus Engine
        </span>
        <div>
          {overallAccepted ? (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>ACCEPTED (0.00% FAR)</span>
            </span>
          ) : (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] font-bold">
              <XCircle className="w-3.5 h-3.5" />
              <span>REJECTED (TRAP BLOCKED)</span>
            </span>
          )}
        </div>
      </div>

      {/* Decision Gate Rules */}
      <div className="space-y-2.5 pt-1">
        {/* Gate 1 */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E7E1D8]">
          <div>
            <span className="text-[#1C1917] font-bold block text-xs">Condition 1: Strong Inlier Volume</span>
            <span className="text-[11px] text-[#78716C]">
              inliers &ge; 30 (Measured: <strong>{testCase.ransacInliers}</strong>)
            </span>
          </div>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            gate1Pass ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]' : 'bg-[#F4EFE6] text-[#78716C]'
          }`}>
            {gate1Pass ? 'SATISFIED' : 'NOT MET'}
          </span>
        </div>

        {/* Gate 2 */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E7E1D8]">
          <div>
            <span className="text-[#1C1917] font-bold block text-xs">Condition 2: Tight Geometric Ratio</span>
            <span className="text-[11px] text-[#78716C]">
              inliers &ge; 6 AND ratio &ge; 0.45 (Measured: <strong>{(testCase.inlierRatio * 100).toFixed(1)}%</strong>)
            </span>
          </div>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            gate2Pass ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]' : 'bg-[#F4EFE6] text-[#78716C]'
          }`}>
            {gate2Pass ? 'SATISFIED' : 'NOT MET'}
          </span>
        </div>
      </div>

      {testCase.rejectionReason && (
        <div className="text-xs text-[#DC2626] p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] leading-relaxed">
          {testCase.rejectionReason}
        </div>
      )}
    </div>
  );
}

export default DualGateMeter;
