import { useState, useRef } from 'react';
import { soundEngine } from '../../hooks/useAudioHaptics';
import { Sparkles, Maximize2 } from 'lucide-react';

export function InteractiveHeroArtifact() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [activePreset, setActivePreset] = useState<'studio' | 'console'>('studio');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 12;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    soundEngine.tick(900, 0.02);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const togglePreset = () => {
    const next = activePreset === 'studio' ? 'console' : 'studio';
    setActivePreset(next);
    soundEngine.click(1400);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* 3D Perspective Card Wrapper */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1000 }}
        className="w-full max-w-[500px] aspect-[4/3] relative rounded-3xl p-1.5 group cursor-grab active:cursor-grabbing select-none"
      >
        {/* Warm ambient aura border */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#FF5722]/30 via-[#38BDF8]/25 to-[#F59E0B]/30 rounded-3xl blur-xl opacity-50 group-hover:opacity-85 transition duration-700 pointer-events-none" />

        {/* 3D Rotating Inner Card */}
        <div
          style={{
            transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(${isHovered ? 1.02 : 1}, ${isHovered ? 1.02 : 1}, 1)`,
            transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full h-full rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E7E1D8] shadow-[0_20px_50px_rgba(28,25,23,0.12)]"
        >
          {/* Main Photographic Visual Image */}
          <img
            src={activePreset === 'studio' ? '/01-hero-craft-studio.png' : '/02-cutroom-tactile-console.png'}
            alt="Parth Singh Creative Technologist Studio Workspace"
            className="w-full h-full object-cover object-center filter brightness-[1.01] group-hover:scale-105 transition-transform duration-700"
          />

          {/* Dynamic Light Specular Reflection following cursor */}
          <div
            style={{
              background: `radial-gradient(circle at ${((rotate.y + 12) / 24) * 100}% ${((-rotate.x + 10) / 20) * 100}%, rgba(255,255,255,0.4) 0%, transparent 65%)`,
            }}
            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-60"
          />

          {/* Top Bar Overlay */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-[#E7E1D8] text-[#1C1917] flex items-center gap-1.5 shadow-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-beacon-orange" />
              <span>{activePreset === 'studio' ? 'STUDIO WORKSPACE' : 'TACTILE CUTROOM CONSOLE'}</span>
            </span>

            <button
              onClick={togglePreset}
              className="px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-md border border-[#E7E1D8] text-[#78716C] hover:text-[#1C1917] flex items-center gap-1 transition-colors text-[11px]"
              title="Switch Visual Artifact"
            >
              <Maximize2 className="w-3 h-3" />
              <span>FLIP SCENE</span>
            </button>
          </div>

          {/* Bottom Telemetry HUD overlay in warm bone/frost */}
          <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-[#E7E1D8] text-xs font-mono flex items-center justify-between shadow-lg">
            <div>
              <span className="text-[10px] text-[#78716C] block uppercase font-bold">Systems Thesis</span>
              <span className="text-sm font-bold text-[#1C1917] tabular-nums">Local-First · Zero Cloud Lock-in</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[#78716C] block uppercase font-bold">Rigor Baseline</span>
              <span className="text-sm font-bold text-[#FF5722] tabular-nums">4K 120 FPS / 0.00% FAR</span>
            </div>
          </div>
        </div>
      </div>

      <span className="text-[11px] font-mono text-[#78716C] mt-3 flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-[#FF5722]" />
        <span>Tactile 3D Stage · Drag & move cursor to inspect light refraction</span>
      </span>
    </div>
  );
}

export default InteractiveHeroArtifact;
