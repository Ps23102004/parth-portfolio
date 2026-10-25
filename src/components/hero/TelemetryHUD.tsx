import { PARTH_PROFILE } from '../../data/parthProfile';

export function TelemetryHUD() {
  return (
    <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl bg-white border border-[#E7E1D8] shadow-[0_4px_20px_rgba(28,25,23,0.04)]">
      {PARTH_PROFILE.heroStats.map((stat, idx) => (
        <div key={idx} className="flex flex-col border-l-2 border-[#FF5722] pl-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#78716C] font-semibold">
            {stat.label}
          </span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-[#1C1917] tracking-tight tabular-nums my-0.5">
            {stat.value}
          </span>
          <span className="text-xs text-[#57534E] font-mono leading-tight">
            {stat.detail}
          </span>
        </div>
      ))}
    </div>
  );
}

export default TelemetryHUD;
