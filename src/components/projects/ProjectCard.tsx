import { Project } from '../../types/portfolio';
import { GlassPanel } from '../common/GlassPanel';
import { TelemetryBadge } from '../common/TelemetryBadge';
import { HonestLimitationCallout } from '../common/HonestLimitationCallout';
import { GithubIcon } from '../common/BrandIcons';
import { ExternalLink, Cpu } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <GlassPanel className="flex flex-col justify-between space-y-6" glow="cyan">
      <div className="space-y-4">
        {/* Category & Links */}
        <div className="flex items-center justify-between">
          <TelemetryBadge variant="cyan">
            {project.category}
          </TelemetryBadge>
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repo for ${project.title}`}
                className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-[#94A3B8] hover:text-[#00F0FF] hover:border-[#00F0FF]/30 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title}`}
                className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-[#94A3B8] hover:text-[#00F0FF] hover:border-[#00F0FF]/30 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Title & Tagline */}
        <div>
          <h3 className="text-xl sm:text-2xl font-bold font-mono text-[#F8FAFC]">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-[#00F0FF] mt-1 font-medium">
            {project.tagline}
          </p>
        </div>

        <p className="text-xs text-[#94A3B8] leading-relaxed">
          {project.description}
        </p>

        {/* Verifiable Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 pt-2 font-mono text-xs">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="p-2.5 rounded bg-black/40 border border-white/5">
              <span className="text-[10px] text-[#64748B] block truncate">
                {metric.label}
              </span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-sm font-bold text-[#F8FAFC] tabular-nums">
                  {metric.value}
                </span>
                {metric.delta && (
                  <span className="text-[10px] text-[#10B981] font-semibold">
                    {metric.delta}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Key Architecture Bulletpoints */}
        <div className="space-y-1.5 text-xs font-mono text-[#CBD5E1] pt-1">
          <span className="text-[11px] text-[#64748B] uppercase tracking-wider block mb-1">
            Core Architecture:
          </span>
          {project.architectureDetails.map((detail, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <Cpu className="w-3.5 h-3.5 text-[#00F0FF]/70 flex-shrink-0 mt-0.5" />
              <span className="text-[11px] text-[#94A3B8]">{detail}</span>
            </div>
          ))}
        </div>

        {/* Honest Limitations Callout */}
        <HonestLimitationCallout
          edgeCase={project.whereItFails.edgeCase}
          impact={project.whereItFails.impact}
          mitigationOrStatus={project.whereItFails.mitigationOrStatus}
        />
      </div>

      {/* Tech Stack Pills Footer */}
      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#94A3B8] border border-white/5"
          >
            {tech}
          </span>
        ))}
      </div>
    </GlassPanel>
  );
}

export default ProjectCard;
