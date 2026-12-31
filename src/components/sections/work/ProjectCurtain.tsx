import { type RefObject } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ShowcaseMockup from '@/components/sections/work/ShowcaseMockup';
import { useIsMobile } from '@/hooks/useIsMobile';
import type { Project } from '@/types/project';
import { getSafeExternalUrl } from '@/utils/url';

interface ProjectCurtainProps {
  project: Project;
  index: number;
  coverRef: RefObject<HTMLDivElement>;
  onOpen: (project: Project) => void;
  onPreloadDrawer?: () => void;
}

export default function ProjectCurtain({
  project,
  index,
  coverRef,
  onOpen,
  onPreloadDrawer,
}: ProjectCurtainProps) {
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ['start end', 'start start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const primaryY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const tertiaryY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.16, 0.22, 0.08]);

  const isOddCard = index % 2 === 0;
  const safeLiveUrl = getSafeExternalUrl(project.liveUrl);

  return (
    <section
      style={{ zIndex: 20 + index * 10 }}
      className={`sticky top-0 flex min-h-[100svh] w-full items-center overflow-x-clip border-t border-white/[0.08] py-20 md:py-24 ${
        isOddCard ? 'bg-graphite' : 'bg-obsidian'
      }`}
    >
      <m.div
        style={isMobile ? undefined : { scale, opacity }}
        className="mx-auto grid w-full max-w-7xl origin-top grid-cols-1 items-center gap-10 px-6 md:gap-12 md:px-12 md:will-change-transform lg:grid-cols-12"
      >
        <div
          className={
            isOddCard ? 'order-2 lg:order-1 lg:col-span-5' : 'order-2 lg:order-2 lg:col-span-5'
          }
        >
          <p className="text-sm font-medium text-zinc-300">Featured Project</p>
          <h3 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            {project.title}
          </h3>
          {project.client && (
            <p className="mt-2 font-mono text-[11px] uppercase tracking-meta text-zinc-500">
              {project.client}
            </p>
          )}
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-zinc-400">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpen(project)}
              onMouseEnter={onPreloadDrawer}
              onFocus={onPreloadDrawer}
              className="focus-ring group inline-flex items-center gap-2 border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:border-signal hover:text-signal"
            >
              View Case Study
              <ArrowRight
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            {safeLiveUrl && (
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group/live inline-flex items-center gap-1.5 rounded-sm px-2 py-2 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:text-signal"
              >
                Live Demo
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
                />
              </a>
            )}
          </div>
        </div>

        <div
          className={
            isOddCard ? 'order-1 lg:order-2 lg:col-span-7' : 'order-1 lg:order-1 lg:col-span-7'
          }
        >
          <button
            type="button"
            onClick={() => onOpen(project)}
            onMouseEnter={onPreloadDrawer}
            onFocus={onPreloadDrawer}
            aria-label={`Open ${project.title} case study`}
            className="focus-ring group/visual block w-full text-left"
          >
            <ShowcaseMockup
              project={project}
              variant={isOddCard ? 'collage' : 'phones'}
              primaryY={isMobile ? undefined : primaryY}
              secondaryY={isMobile ? undefined : secondaryY}
              tertiaryY={isMobile ? undefined : tertiaryY}
              glowOpacity={isMobile ? undefined : glowOpacity}
            />
          </button>
        </div>
      </m.div>
    </section>
  );
}
