import { AlertTriangle } from 'lucide-react';

interface HonestLimitationCalloutProps {
  edgeCase: string;
  impact: string;
  mitigationOrStatus: string;
}

export function HonestLimitationCallout({
  edgeCase,
  impact,
  mitigationOrStatus,
}: HonestLimitationCalloutProps) {
  return (
    <div className="mt-4 p-4 rounded-lg bg-[#F59E0B]/5 border border-[#F59E0B]/20 text-xs font-mono">
      <div className="flex items-center gap-2 text-[#F59E0B] font-semibold mb-1.5 uppercase tracking-wider">
        <AlertTriangle className="w-3.5 h-3.5" />
        <span>Where this fails / Boundary edge case</span>
      </div>
      <div className="space-y-1 text-[#94A3B8]">
        <p>
          <span className="text-[#E2E8F0] font-medium">Trigger:</span> {edgeCase}
        </p>
        <p>
          <span className="text-[#E2E8F0] font-medium">Failure mode:</span> {impact}
        </p>
        <p>
          <span className="text-[#10B981] font-medium">Engineering mitigation:</span> {mitigationOrStatus}
        </p>
      </div>
    </div>
  );
}

export default HonestLimitationCallout;
