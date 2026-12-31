import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { CardChromeBar, CardMedia } from '@/components/sections/work/CarouselCard';
import { useIsMobile } from '@/hooks/useIsMobile';
import type { Project } from '@/types/project';
import { getSafeExternalUrl } from '@/utils/url';

interface MoreInTheMakingCarouselProps {
  projects: Project[];
  onOpen: (project: Project) => void;
  onPreloadDrawer?: () => void;
}

const AUTO_ADVANCE_MS = 4000;
const SWIPE_THRESHOLD_PX = 50;
const CARD_SPRING = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  if (total === 0) return 0;
  let diff = (index - activeIndex) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function getCardPose(offset: number, isMobile: boolean) {
  const abs = Math.abs(offset);
  const sign = Math.sign(offset);

  if (abs === 0) {
    return { x: '0%', scale: 1, opacity: 1, zIndex: 30, interactive: true };
  }

  if (isMobile) {
    if (abs === 1) {
      return { x: `${sign * 78}%`, scale: 0.86, opacity: 0.55, zIndex: 20, interactive: true };
    }
    return { x: `${sign * 112}%`, scale: 0.78, opacity: 0, zIndex: 0, interactive: false };
  }

  if (abs === 1) {
    return { x: `${sign * 38}%`, scale: 0.84, opacity: 0.9, zIndex: 20, interactive: true };
  }
  if (abs === 2) {
    return { x: `${sign * 64}%`, scale: 0.7, opacity: 0.7, zIndex: 10, interactive: true };
  }
  if (abs === 3) {
    return { x: `${sign * 84}%`, scale: 0.58, opacity: 0.45, zIndex: 5, interactive: true };
  }
  return { x: `${sign * 96}%`, scale: 0.5, opacity: 0, zIndex: 0, interactive: false };
}

export default function MoreInTheMakingCarousel({
  projects,
  onOpen,
  onPreloadDrawer,
}: MoreInTheMakingCarouselProps) {
  const total = projects.length;
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isPageHidden, setIsPageHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false,
  );

  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    swiping: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return;
      setActiveIndex(((index % total) + total) % total);
    },
    [total],
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => setIsPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const canAutoPlay =
    total > 1 &&
    !showAll &&
    !isPaused &&
    !isHovered &&
    !isDragging &&
    isInView &&
    !isPageHidden &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!canAutoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [canAutoPlay, total]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (showAll) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setIsPaused(true);
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setIsPaused(true);
      goPrev();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    suppressClickRef.current = false;
    pointerRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      swiping: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = pointerRef.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.swiping && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
      state.swiping = true;
      setIsDragging(true);
    }
  };

  const finishPointer = (event: PointerEvent<HTMLDivElement>) => {
    const state = pointerRef.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    if (state.swiping && Math.abs(dx) >= SWIPE_THRESHOLD_PX) {
      suppressClickRef.current = true;
      setIsPaused(true);
      if (dx < 0) goNext();
      else goPrev();
    }
    pointerRef.current = null;
    setIsDragging(false);
  };

  const handleCardClick = (index: number, offset: number, project: Project) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    setIsPaused(true);
    if (offset === 0) {
      onOpen(project);
    } else {
      goTo(index);
    }
  };

  if (total === 0) return null;

  const transition = prefersReducedMotion ? { duration: 0 } : CARD_SPRING;

  return (
    <section
      ref={sectionRef}
      id="archive"
      aria-roledescription={showAll ? undefined : 'carousel'}
      aria-label="More in the making projects"
      onKeyDown={handleKeyDown}
      className="relative overflow-x-clip bg-obsidian py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-signal/80" />
              <p className="font-mono text-[11px] uppercase tracking-meta text-zinc-400">
                In Progress
              </p>
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">
              More in the making.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsPaused(true);
              setShowAll((prev) => !prev);
            }}
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-signal hover:text-signal"
          >
            {showAll ? 'Back to carousel' : 'View all projects'}
            <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {showAll ? (
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const safeLiveUrl = getSafeExternalUrl(project.liveUrl);

              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-graphite transition-colors duration-200 hover:border-white/25"
                >
                  <button
                    type="button"
                    onClick={() => onOpen(project)}
                    onMouseEnter={onPreloadDrawer}
                    onFocus={onPreloadDrawer}
                    aria-label={`Open ${project.title} case study`}
                    className="focus-ring block w-full text-left"
                  >
                    <CardChromeBar project={project} compact />
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#090b0f]">
                      <CardMedia project={project} />
                    </div>
                  </button>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[10px] uppercase tracking-meta text-zinc-500">
                      {project.category} / {project.year}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpen(project)}
                      onMouseEnter={onPreloadDrawer}
                      onFocus={onPreloadDrawer}
                      className="focus-ring mt-2 text-left"
                    >
                      <h3 className="text-lg font-medium text-white transition-colors duration-200 group-hover:text-signal">
                        {project.title}
                      </h3>
                    </button>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>
                    {safeLiveUrl && (
                      <a
                        href={safeLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring mt-4 inline-flex w-fit items-center gap-1.5 rounded-sm font-mono text-[10px] uppercase tracking-meta text-zinc-300 transition-colors duration-200 hover:text-signal"
                      >
                        Live demo
                        <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <>
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishPointer}
              onPointerCancel={finishPointer}
              style={{ touchAction: 'pan-y' }}
              className="relative mt-14 select-none overflow-x-clip py-6 md:mt-16"
            >
              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  goPrev();
                }}
                aria-label="Previous project"
                className="focus-ring absolute left-2 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-white backdrop-blur-md transition-colors duration-200 hover:border-signal hover:text-signal md:flex"
              >
                <ChevronLeft size={19} strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  goNext();
                }}
                aria-label="Next project"
                className="focus-ring absolute right-2 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-white backdrop-blur-md transition-colors duration-200 hover:border-signal hover:text-signal md:flex"
              >
                <ChevronRight size={19} strokeWidth={1.75} aria-hidden="true" />
              </button>

              <div className="relative mx-auto w-full max-w-[310px] sm:max-w-[440px] md:max-w-[620px] lg:max-w-[700px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-6 top-6 bottom-6 hidden rounded-full bg-signal/[0.14] blur-[90px] md:block"
                />
                <div aria-hidden="true" className="invisible pointer-events-none w-full">
                  <div className="h-8 w-full" />
                  <div className="aspect-[16/9] w-full" />
                  <div className="border-t border-transparent px-4 py-3.5 md:px-5 md:py-4">
                    <span className="block text-sm md:text-base">Spacer</span>
                    <span className="mt-1 block text-[10px]">Meta</span>
                  </div>
                </div>
                {projects.map((project, index) => {
                  const offset = getCircularOffset(index, activeIndex, total);
                  const absOffset = Math.abs(offset);
                  const isHidden = isMobile ? absOffset > 1 : absOffset > 3;
                  const pose = getCardPose(offset, isMobile);
                  const isActive = offset === 0;

                  return (
                    <m.div
                      key={project.id}
                      initial={false}
                      animate={{
                        x: pose.x,
                        scale: pose.scale,
                        opacity: pose.opacity,
                      }}
                      transition={transition}
                      style={{ zIndex: pose.zIndex }}
                      aria-hidden={isHidden || undefined}
                      className={`absolute inset-x-0 top-0 ${
                        pose.interactive ? 'pointer-events-auto' : 'pointer-events-none'
                      } will-change-transform`}
                    >
                      <button
                        type="button"
                        tabIndex={pose.interactive ? 0 : -1}
                        onClick={() => handleCardClick(index, offset, project)}
                        onMouseEnter={onPreloadDrawer}
                        onFocus={onPreloadDrawer}
                        aria-label={
                          isActive ? `Open ${project.title} case study` : `Center ${project.title}`
                        }
                        className={`focus-ring group/card relative block w-full overflow-hidden rounded-2xl border bg-[#0e1014] text-left transition-colors duration-300 ${
                          isHidden
                            ? 'border-transparent shadow-none'
                            : isActive
                              ? 'border-white/25 shadow-[0_18px_42px_rgba(0,0,0,0.68)] md:shadow-[0_32px_90px_rgba(0,0,0,0.86),0_0_40px_rgba(0,212,255,0.12)]'
                              : 'border-white/[0.12] shadow-[0_12px_28px_rgba(0,0,0,0.45)] hover:border-white/25 md:shadow-[0_22px_55px_rgba(0,0,0,0.68)]'
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-signal/70 to-transparent"
                          />
                        )}
                        <CardChromeBar project={project} showLiveBadge />
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090b0f]">
                          <CardMedia project={project} eager={absOffset <= 1} />
                          {!isActive && !isHidden && (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 z-20 bg-[#050505]/35"
                            />
                          )}
                        </div>
                        <div className="flex flex-col items-center justify-center border-t border-white/[0.08] bg-graphite px-4 py-3.5 md:px-5 md:py-4">
                          <span className="max-w-full truncate text-center text-sm font-semibold tracking-tight text-white md:text-base">
                            {project.title}
                          </span>
                          <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-meta text-zinc-400">
                            {project.category} · {project.year}
                            {isActive && (
                              <span className="hidden items-center gap-0.5 text-signal transition-transform duration-200 group-hover/card:translate-x-0.5 sm:inline-flex">
                                · View
                                <ArrowUpRight size={11} strokeWidth={1.75} aria-hidden="true" />
                              </span>
                            )}
                          </span>
                        </div>
                      </button>
                    </m.div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-3 md:mt-10 md:gap-4">
              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  goPrev();
                }}
                aria-label="Previous project"
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-graphite text-white transition-colors duration-200 hover:border-signal hover:text-signal md:hidden"
              >
                <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>

              <div role="tablist" aria-label="Choose project" className="flex items-center gap-1">
                {projects.map((project, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Go to project ${index + 1} of ${total}: ${project.title}`}
                      onClick={() => {
                        setIsPaused(true);
                        goTo(index);
                      }}
                      className="focus-ring flex h-6 items-center justify-center rounded-full px-1"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ease-quiet ${
                          isActive ? 'w-6 bg-signal' : 'w-2 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                aria-pressed={isPaused}
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-graphite text-zinc-200 transition-colors duration-200 hover:border-signal hover:text-signal"
              >
                {isPaused ? (
                  <Play size={14} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Pause size={14} strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  goNext();
                }}
                aria-label="Next project"
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-graphite text-white transition-colors duration-200 hover:border-signal hover:text-signal md:hidden"
              >
                <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
