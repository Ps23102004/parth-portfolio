import { clsx } from 'clsx';

interface MonospaceStatProps {
  label: string;
  value: string;
  delta?: string;
  description?: string;
  variant?: 'cyan' | 'emerald' | 'amber' | 'neutral';
}

export function MonospaceStat({
  label,
  value,
  delta,
  description,
  variant = 'cyan',
}: MonospaceStatProps) {
  const valueColor = {
    cyan: 'text-[#00F0FF]',
    emerald: 'text-[#10B981]',
    amber: 'text-[#F59E0B]',
    neutral: 'text-[#F8FAFC]',
  }[variant];

  return (
    <div className="flex flex-col">
      <span className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-0.5">
        {label}
      </span>
      <div className="flex items-baseline gap-2">
        <span className={clsx('text-xl md:text-2xl font-bold font-mono tabular-nums tracking-tight', valueColor)}>
          {value}
        </span>
        {delta && (
          <span className="text-xs font-mono text-[#10B981] font-semibold">
            {delta}
          </span>
        )}
      </div>
      {description && (
        <span className="text-xs text-[#94A3B8] mt-0.5">
          {description}
        </span>
      )}
    </div>
  );
}

export default MonospaceStat;
