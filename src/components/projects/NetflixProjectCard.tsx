import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MagneticButton } from '../common/MagneticButton';
import { GithubIcon } from '../common/BrandIcons';
import { Project } from '../../types/portfolio';
import { soundEngine } from '../../hooks/useAudioHaptics';
import { ExternalLink, Activity } from 'lucide-react';

interface NetflixProjectCardProps {
  project: Project;
  imageFallback: string;
}

export const NetflixProjectCard: React.FC<NetflixProjectCardProps> = ({
  project,
  imageFallback,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const dwellTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    // 200ms dwell filter: Only trigger when cursor rests deliberately
    dwellTimerRef.current = setTimeout(() => {
      setIsExpanded(true);
      soundEngine.tick(1100, 0.02);
    }, 200);
  };

  const handleMouseLeave = () => {
    if (dwellTimerRef.current) {
      clearTimeout(dwellTimerRef.current);
    }
    setIsExpanded(false);
  };

  useEffect(() => {
    return () => {
      if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
    };
  }, []);

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[400px] select-none"
    >
      {/* BASE PLACEHOLDER CARD: Anchors layout grid footprint */}
      <div className="absolute inset-0 rounded-2xl bg-white border border-[#E7E1D8] p-6 flex flex-col justify-between overflow-hidden shadow-sm hover:border-[#1C1917]/30 transition-all duration-300">
        <div>
          <div className="flex justify-between items-start mb-3">
            <span className="font-mono text-[11px] text-[#FF5722] uppercase tracking-wider font-bold bg-[#FFF1EC] px-2.5 py-0.5 rounded-full border border-[#FF5722]/20">
              {project.category}
            </span>
            <span className="font-mono text-xs text-[#78716C] flex items-center gap-1">
              <Activity className="w-3 h-3 text-[#10B981]" />
              {project.metrics[0]?.value}
            </span>
          </div>

          <div className="relative h-40 w-full rounded-xl overflow-hidden mb-4 bg-[#F4EFE6] border border-[#E7E1D8]">
            <img
              src={imageFallback}
              alt={project.title}
              className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-2 left-3 right-3 flex justify-between items-end text-white text-xs font-mono">
              <span className="font-bold drop-shadow">{project.title}</span>
              <span className="text-[10px] bg-black/60 backdrop-blur-md px-2 py-0.5 rounded">
                Hover to Expand
              </span>
            </div>
          </div>

          <h3 className="text-xl font-serif font-semibold text-[#1C1917] tracking-tight">
            {project.title}
          </h3>
          <p className="mt-1 text-xs text-[#78716C] line-clamp-2 leading-relaxed">
            {project.tagline}
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-[#F4EFE6]">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono bg-[#FAF8F5] border border-[#E7E1D8] px-2 py-0.5 rounded text-[#44403C]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* ELEVATED HOVER POPOUT (Expands out without triggering DOM reflow) */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 0 }}
            animate={{ opacity: 1, scale: 1.12, y: -24 }}
            exit={{ opacity: 0, scale: 0.96, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 320,
              damping: 25,
              mass: 0.7,
            }}
            className="absolute top-0 left-0 w-full min-h-[490px] z-50 rounded-2xl bg-[#FFFFFF] border border-[#E7E1D8] shadow-[0_28px_65px_rgba(28,25,23,0.18)] flex flex-col overflow-hidden pointer-events-auto"
            style={{ transformOrigin: 'center center' }}
          >
            {/* Visual Media Header */}
            <div className="relative h-48 w-full bg-[#1C1917] overflow-hidden">
              <img
                src={imageFallback}
                alt={project.title}
                className="w-full h-full object-cover filter brightness-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[#38BDF8] text-[10px] font-mono font-bold">
                  INTERACTIVE PREVIEW
                </span>
              </div>
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="text-[11px] font-mono text-[#38BDF8] uppercase tracking-wider block">
                  {project.category}
                </span>
                <h4 className="text-xl font-serif font-bold text-white tracking-tight">
                  {project.title}
                </h4>
              </div>
            </div>

            {/* Expanded Body Context */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3 bg-[#FFFFFF]">
              <div>
                <p className="text-xs text-[#57534E] leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Metrics telemetry display */}
                <div className="grid grid-cols-2 gap-2 my-3 p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]">
                  {project.metrics.slice(0, 2).map((metric, i) => (
                    <div key={i} className="font-mono">
                      <span className="text-[10px] uppercase text-[#78716C] block truncate">
                        {metric.label}
                      </span>
                      <span className="text-sm font-bold text-[#1C1917] tabular-nums">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Where it fails preview badge */}
                <div className="text-[11px] font-mono text-[#FF5722] bg-[#FFF1EC] p-2 rounded-lg border border-[#FF5722]/20 flex items-start gap-1.5">
                  <span className="font-bold">Edge Case:</span>
                  <span className="text-[#57534E] truncate">{project.whereItFails.edgeCase}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-[#E7E1D8]">
                {project.githubUrl && (
                  <MagneticButton
                    variant="secondary"
                    className="!px-3 !py-1.5 !text-[11px] flex-1"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>CODE</span>
                  </MagneticButton>
                )}
                <MagneticButton
                  variant="orange"
                  className="!px-3 !py-1.5 !text-[11px] flex-1"
                  onClick={() => {
                    const el = document.getElementById('simulators');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>TRY DEMO</span>
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NetflixProjectCard;
