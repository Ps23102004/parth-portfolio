import { useState } from 'react';
import { FLAGSHIP_PROJECTS } from '../../data/flagshipProjects';
import { NetflixProjectCard } from './NetflixProjectCard';

type CategoryFilter = 'ALL' | 'Local AI' | 'Systems & Graphics' | 'Evaluation & Infra';

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('ALL');

  const filteredProjects = activeFilter === 'ALL'
    ? FLAGSHIP_PROJECTS
    : FLAGSHIP_PROJECTS.filter((p) => p.category === activeFilter);

  const categories: CategoryFilter[] = ['ALL', 'Local AI', 'Systems & Graphics', 'Evaluation & Infra'];

  const projectImages: Record<string, string> = {
    cutroom: '/02-cutroom-tactile-console.png',
    same: '/03-same-visual-search.png',
    'llm-ladder': '/01-hero-craft-studio.png',
    farmbot: '/04-farmbot-botanical-tech.png',
    'agent-office': '/02-cutroom-tactile-console.png',
    visaradar: '/03-same-visual-search.png',
    homeground: '/04-farmbot-botanical-tech.png',
  };

  return (
    <section id="projects" className="py-24 relative bg-warm-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Section Header & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E7E1D8]">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0F2FE] border border-[#BAE6FD] text-xs font-mono text-[#0369A1] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
              <span>SELECTED SYSTEMS & MODELS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C1917]">
              Things I've Built.
            </h2>
            <p className="text-sm font-mono text-[#78716C] max-w-xl">
              Hover any card to inspect live telemetry, failure boundaries, and code repositories.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full border transition-all ${
                  activeFilter === cat
                    ? 'bg-[#1C1917] text-white border-[#1C1917] shadow-sm font-bold'
                    : 'bg-white text-[#78716C] border-[#E7E1D8] hover:border-[#1C1917]/30 hover:text-[#1C1917]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Netflix-Style Expandable Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {filteredProjects.map((project) => (
            <NetflixProjectCard
              key={project.id}
              project={project}
              imageFallback={projectImages[project.id] || '/01-hero-craft-studio.png'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
