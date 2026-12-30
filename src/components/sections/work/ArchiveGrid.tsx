import { useState } from 'react';
import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProjectPreview from '@/components/sections/work/ProjectPreview';
import { EASE, fadeUp, viewportOnce } from '@/constants/motion';
import type { Project } from '@/types/project';
import { getSafeExternalUrl } from '@/utils/url';

interface ArchiveGridProps {
  projects: Project[];
  onOpen: (project: Project) => void;
  onPreloadDrawer?: () => void;
}

type ArchiveFilter = 'all' | 'live';

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.075 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function ArchiveGrid({ projects, onOpen, onPreloadDrawer }: ArchiveGridProps) {
  const [filter, setFilter] = useState<ArchiveFilter>('all');
  const liveCount = projects.filter((project) =>
    Boolean(getSafeExternalUrl(project.liveUrl)),
  ).length;
  const visibleProjects =
    filter === 'live'
      ? projects.filter((project) => Boolean(getSafeExternalUrl(project.liveUrl)))
      : projects;

  return (
    <div id="archive" className="container-x py-28 md:py-36">
      <m.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="eyebrow">Selected archive / {String(projects.length).padStart(2, '0')}</p>
        <h2 className="display-heading mt-5 text-5xl leading-[0.95] text-text md:text-7xl">
          More in the making.
        </h2>
        <p className="mx-auto mt-6 max-w-[48ch] text-[15px] leading-[1.7] text-body">
          A wider look at the products, platforms, and live client builds that have shaped the
          Avenor point of view.
        </p>

        {liveCount > 0 && (
          <div
            role="group"
            aria-label="Filter archive projects"
            className="mt-8 inline-flex items-center gap-2"
          >
            <button
              type="button"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`focus-ring rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-meta transition-colors duration-500 ease-quiet ${
                filter === 'all'
                  ? 'border-text bg-text text-obsidian'
                  : 'border-white/[0.12] text-body hover:border-white/[0.38] hover:text-text'
              }`}
            >
              All ({projects.length})
            </button>
            <button
              type="button"
              aria-pressed={filter === 'live'}
              onClick={() => setFilter('live')}
              className={`focus-ring inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-meta transition-colors duration-500 ease-quiet ${
                filter === 'live'
                  ? 'border-text bg-text text-obsidian'
                  : 'border-white/[0.12] text-body hover:border-white/[0.38] hover:text-text'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  filter === 'live' ? 'bg-obsidian' : 'bg-signal'
                }`}
              />
              Live demos ({liveCount})
            </button>
          </div>
        )}
      </m.div>

      <m.div
        key={filter}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={gridVariants}
        className="mt-20 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3"
      >
        {visibleProjects.map((project) => {
          const safeLiveUrl = getSafeExternalUrl(project.liveUrl);

          return (
            <m.article key={project.id} variants={cardVariants} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onOpen(project)}
                onMouseEnter={onPreloadDrawer}
                onFocus={onPreloadDrawer}
                aria-label={`Open ${project.title} case study`}
                className="focus-ring block w-full text-left"
              >
                <ProjectPreview project={project} compact />
              </button>

              <button
                type="button"
                onClick={() => onOpen(project)}
                onMouseEnter={onPreloadDrawer}
                onFocus={onPreloadDrawer}
                className="focus-ring mt-6 block text-left"
              >
                <span className="font-mono text-[10px] uppercase tracking-meta text-muted">
                  {project.category} / {project.year}
                </span>
                <h3 className="mt-3 text-[20px] font-medium tracking-[-0.02em] text-body transition-colors duration-500 ease-quiet group-hover:text-text">
                  {project.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-muted">{project.summary}</p>
              </button>

              {safeLiveUrl && (
                <div className="mt-4">
                  <a
                    href={safeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring group/live inline-flex items-center gap-2 rounded-sm font-mono text-[10px] uppercase tracking-meta text-body transition-colors duration-500 ease-quiet hover:text-text"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    Live demo
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="transition-transform duration-500 ease-quiet group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
                    />
                  </a>
                </div>
              )}
            </m.article>
          );
        })}
      </m.div>
    </div>
  );
}
