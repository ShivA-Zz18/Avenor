import { useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import MagneticLiquidButton from '@/components/ui/MagneticLiquidButton';
import { EASE } from '@/constants/motion';
import { pauseSmoothScroll, resumeSmoothScroll } from '@/hooks/useLenis';
import type { Project } from '@/types/project';
import { getSafeExternalUrl } from '@/utils/url';

interface CaseStudyDrawerProps {
  project: Project;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const safeLiveUrl = getSafeExternalUrl(project.liveUrl);
  const gallery = project.gallery ?? [];
  const activeSlide = gallery[selectedIndex] ?? gallery[0];

  useEffect(() => {
    setSelectedIndex(0);
  }, [project.id]);

  useEffect(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (gallery.length > 1 && event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % gallery.length);
        return;
      }

      if (gallery.length > 1 && event.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    pauseSmoothScroll();
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      resumeSmoothScroll();
      previousFocusRef.current?.focus();
    };
  }, [gallery.length, onClose]);

  return (
    <>
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="fixed inset-0 z-[110] bg-black/80 md:bg-black/75 md:backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <m.aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        data-lenis-prevent
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.55, ease: EASE }}
        className="fixed inset-y-0 right-0 z-[120] w-full max-w-xl overflow-y-auto border-l border-white/[0.08] bg-elevated shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-elevated px-6 py-5 md:bg-elevated/90 md:px-10 md:backdrop-blur-xl">
          <span className="eyebrow">Case study / {project.year}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="focus-ring rounded-sm p-1.5 text-body transition-colors duration-500 ease-quiet hover:text-text"
          >
            <X size={20} strokeWidth={1.25} />
          </button>
        </div>

        <div className="px-6 pb-16 pt-10 md:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/[0.12] px-3 py-1 font-mono text-[10px] uppercase tracking-meta text-body">
              {project.category}
            </span>
            {project.client && (
              <span className="font-mono text-[10px] uppercase tracking-meta text-muted">
                {project.client}
              </span>
            )}
          </div>

          <h3 className="display-heading mt-6 text-5xl leading-none text-text">{project.title}</h3>

          {safeLiveUrl && (
            <div className="mt-7">
              <MagneticLiquidButton
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                arrow="up-right"
              >
                Visit live site
              </MagneticLiquidButton>
            </div>
          )}

          {activeSlide && (
            <div className="mt-10 border-t border-white/[0.08] pt-6">
              <div className="flex items-center justify-between">
                <h4 className="eyebrow">Live showcase screens</h4>
                <span className="font-mono text-[10px] uppercase tracking-meta text-muted">
                  0{selectedIndex + 1} / 0{gallery.length}
                </span>
              </div>

              <div className="relative mt-4 overflow-hidden rounded-lg border border-white/[0.1] bg-obsidian">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain bg-obsidian"
                  />
                </div>

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
                      }
                      aria-label="Previous screen"
                      className="focus-ring absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.16] bg-obsidian/80 text-text backdrop-blur-md transition-colors duration-300 hover:border-white/[0.45]"
                    >
                      <ChevronLeft size={16} strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((prev) => (prev + 1) % gallery.length)}
                      aria-label="Next screen"
                      className="focus-ring absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.16] bg-obsidian/80 text-text backdrop-blur-md transition-colors duration-300 hover:border-white/[0.45]"
                    >
                      <ChevronRight size={16} strokeWidth={1.5} />
                    </button>
                  </>
                )}
              </div>

              {activeSlide.caption && (
                <p className="mt-3 text-[13px] text-body">{activeSlide.caption}</p>
              )}

              {gallery.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {gallery.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`View screen ${idx + 1}: ${item.caption ?? item.alt}`}
                      aria-current={idx === selectedIndex ? 'true' : undefined}
                      className={`focus-ring overflow-hidden rounded border transition-all duration-300 ${
                        idx === selectedIndex
                          ? 'border-signal opacity-100'
                          : 'border-white/[0.1] opacity-55 hover:border-white/[0.3] hover:opacity-90'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full bg-obsidian">
                        <img
                          src={item.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {[
            { label: 'Challenge', body: project.challenge },
            { label: 'Architecture', body: project.solution },
          ].map((section) => (
            <div key={section.label} className="mt-12 border-t border-white/[0.08] pt-6">
              <h4 className="eyebrow">{section.label}</h4>
              <p className="mt-4 text-[15px] leading-[1.75] text-body">{section.body}</p>
            </div>
          ))}

          <div className="mt-12 border-t border-white/[0.08] pt-6">
            <h4 className="eyebrow">Tech stack</h4>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              {project.stack.map((stackItem) => (
                <span
                  key={stackItem}
                  className="font-mono text-[10px] uppercase tracking-meta text-body"
                >
                  {stackItem}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 border-t border-white/[0.08] pt-6">
            <h4 className="eyebrow">Outcome</h4>
            <p className="mt-4 text-[15px] leading-[1.75] text-body">{project.outcome}</p>
          </div>
        </div>
      </m.aside>
    </>
  );
}
