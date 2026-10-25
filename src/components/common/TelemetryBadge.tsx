import { ReactNode } from 'react';
import { clsx } from 'clsx';

interface TelemetryBadgeProps {
  children: ReactNode;
  variant?: 'cyan' | 'emerald' | 'amber' | 'crimson' | 'neutral';
  pulse?: boolean;
  className?: string;
}

export function TelemetryBadge({
  children,
  variant = 'cyan',
  pulse = false,
  className,
}: TelemetryBadgeProps) {
  const variantStyles = {
    cyan: 'bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/30',
    emerald: 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/30',
    amber: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/30',
    crimson: 'bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/30',
    neutral: 'bg-white/5 text-[#94A3B8] border-white/10',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono border font-medium tabular-nums tracking-wide',
        variantStyles[variant],
        className
      )}
    >
      {pulse && (
        <span
          className={clsx(
            'w-1.5 h-1.5 rounded-full animate-beacon',
            variant === 'emerald' && 'bg-[#10B981]',
            variant === 'cyan' && 'bg-[#00F0FF]',
            variant === 'amber' && 'bg-[#F59E0B]',
            variant === 'crimson' && 'bg-[#EF4444]',
            variant === 'neutral' && 'bg-white/50'
          )}
        />
      )}
      {children}
    </span>
  );
}

export default TelemetryBadge;
