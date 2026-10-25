import { FrameBudgetSlice } from '../../../types/simulators';

interface BudgetBarProps {
  slices: FrameBudgetSlice[];
  targetBudgetMs: number;
  measuredTotalMs: number;
}

export function BudgetBar({ slices, targetBudgetMs, measuredTotalMs }: BudgetBarProps) {
  const isWithinBudget = measuredTotalMs <= targetBudgetMs;
  const headroomMs = Math.max(0, targetBudgetMs - measuredTotalMs);

  return (
    <div className="space-y-3 font-mono p-6 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8]">
      <div className="flex flex-wrap items-center justify-between text-xs gap-2">
        <span className="text-[#1C1917] font-bold">4K 120 FPS FRAME TIME BREAKDOWN</span>
        <div className="flex items-center gap-2">
          <span className="text-[#78716C]">MEASURED:</span>
          <span className={`font-bold tabular-nums ${isWithinBudget ? 'text-[#059669]' : 'text-[#DC2626]'}`}>
            {measuredTotalMs.toFixed(2)}ms
          </span>
          <span className="text-[#78716C]">/</span>
          <span className="text-[#1C1917] font-semibold tabular-nums">{targetBudgetMs.toFixed(2)}ms MAX</span>
        </div>
      </div>

      {/* Stacked Horizontal Budget Bar */}
      <div className="h-7 w-full rounded-xl bg-[#E7E1D8] border border-[#D5CDBD] p-1 flex overflow-hidden">
        {slices.map((slice, idx) => {
          const widthPercent = (slice.durationMs / targetBudgetMs) * 100;
          return (
            <div
              key={idx}
              style={{
                width: `${widthPercent}%`,
                backgroundColor: slice.color === '#38BDF8' ? '#0284C7' : slice.color === '#10B981' ? '#059669' : '#FF5722',
              }}
              className="h-full relative group transition-all duration-150 rounded-sm"
              title={`${slice.name}: ${slice.durationMs.toFixed(2)}ms`}
            />
          );
        })}
        {/* Headroom / Idle Margin */}
        <div
          style={{ width: `${(headroomMs / targetBudgetMs) * 100}%` }}
          className="h-full bg-white/40 border-l border-dashed border-[#A8A29E]"
          title={`Idle Headroom: ${headroomMs.toFixed(2)}ms`}
        />
      </div>

      {/* Legend & Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
        {slices.map((slice, idx) => {
          const pillColor = slice.color === '#38BDF8' ? '#0284C7' : slice.color === '#10B981' ? '#059669' : '#FF5722';
          return (
            <div key={idx} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-[#E7E1D8] shadow-sm">
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: pillColor }}
              />
              <div className="flex flex-col min-w-0">
                <span className="text-[#78716C] text-[11px] truncate">{slice.name}</span>
                <span className="text-[#1C1917] font-bold tabular-nums">
                  {slice.durationMs.toFixed(2)}ms
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BudgetBar;
