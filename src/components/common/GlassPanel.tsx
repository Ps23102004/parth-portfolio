import { ReactNode, useRef, useState } from 'react';
import { clsx } from 'clsx';
import { soundEngine } from '../../hooks/useAudioHaptics';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  glow?: 'cyan' | 'emerald' | 'amber' | 'none';
  interactive?: boolean;
}

export function GlassPanel({
  children,
  className,
  glow = 'none',
  interactive = true,
}: GlassPanelProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, isInside: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      isInside: true,
    });
  };

  const handleMouseEnter = () => {
    setMousePos((prev) => ({ ...prev, isInside: true }));
    soundEngine.tick(700, 0.015);
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, isInside: false }));
  };

  const glowColors = {
    none: 'rgba(255, 255, 255, 0.06)',
    cyan: 'rgba(0, 240, 255, 0.12)',
    emerald: 'rgba(16, 185, 129, 0.12)',
    amber: 'rgba(245, 158, 11, 0.12)',
  };

  return (
    <div
      ref={panelRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={clsx(
        'relative rounded-xl p-6 bg-[#0E1017]/85 backdrop-blur-xl border border-white/10 transition-all duration-[var(--sc-duration-fast)] overflow-hidden group',
        interactive && 'hover:border-white/25 hover:-translate-y-0.5 shadow-xl hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)]',
        className
      )}
    >
      {/* Dynamic Cursor Spotlight Following Border & Surface */}
      {mousePos.isInside && (
        <div
          style={{
            background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, ${glowColors[glow]}, transparent 65%)`,
          }}
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-100 mix-blend-screen"
        />
      )}

      {/* Content wrapper */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default GlassPanel;
