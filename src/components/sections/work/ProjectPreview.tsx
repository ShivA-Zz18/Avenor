import { m } from 'framer-motion';
import { defaultPreviewMeta, projectPreviewMeta } from '@/data/projectPreviews';
import type { ParallaxStyle, Project } from '@/types/project';

interface ProjectPreviewProps {
  project: Project;
  compact?: boolean;
  desktopStyle?: ParallaxStyle;
  deviceStyle?: ParallaxStyle;
  glowStyle?: ParallaxStyle;
}

export default function ProjectPreview({
  project,
  compact = false,
  desktopStyle,
  deviceStyle,
  glowStyle,
}: ProjectPreviewProps) {
  const meta = projectPreviewMeta[project.id] ?? defaultPreviewMeta;
  const hasDesktopImage = Boolean(project.previewDesktopImage);
  const hasMobileImage = Boolean(project.previewMobileImage);

  return (
    <div
      className={`group/preview relative overflow-hidden ${compact ? 'aspect-[1.12]' : 'aspect-[1.28]'}`}
      style={{ background: meta.background }}
    >
      {glowStyle ? (
        <m.div
          style={glowStyle}
          className="pointer-events-none absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal blur-[80px] will-change-transform"
        />
      ) : (
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal blur-[80px]" />
      )}

      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)',
          backgroundSize: compact ? '38px 38px' : '54px 54px',
        }}
      />

      <m.div
        style={desktopStyle}
        className={`absolute left-[8%] top-[14%] w-[68%] overflow-hidden rounded-[10px] border border-black/10 bg-[#f1f1ef] shadow-[0_30px_80px_rgba(0,0,0,0.35)] transition-transform duration-700 ease-quiet group-hover/preview:-translate-y-2 group-hover/preview:translate-x-1 ${compact ? 'top-[13%]' : ''}`}
      >
        <div className="flex h-7 items-center gap-1.5 border-b border-black/10 px-3">
          <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-black/10" />
          <span className="h-1.5 w-1.5 rounded-full bg-black/10" />
          <span className="ml-auto font-mono text-[6px] tracking-meta text-black/30">
            {meta.label}
          </span>
        </div>

        {hasDesktopImage ? (
          <div
            className={`relative overflow-hidden bg-[#121011] ${
              compact ? 'h-[128px]' : 'h-[190px] md:h-[250px]'
            }`}
          >
            <img
              src={project.previewDesktopImage}
              alt={`${project.title} desktop website preview`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
        ) : (
          <div
            className={`grid grid-cols-[0.8fr_1.2fr] gap-4 p-5 ${
              compact ? 'min-h-[128px]' : 'min-h-[190px] md:min-h-[250px] md:p-7'
            }`}
          >
            <div className="flex flex-col justify-between">
              <div>
                <span className="font-mono text-[7px] tracking-meta text-black/40">
                  {project.year} / 001
                </span>
                <div className="mt-5 h-2 w-16 rounded-full bg-black/75" />
                <div className="mt-2 h-1.5 w-24 rounded-full bg-black/15" />
                <div className="mt-1.5 h-1.5 w-20 rounded-full bg-black/10" />
              </div>
              <div className="h-7 w-7 rounded-full border border-black/20" />
            </div>
            <div className="flex items-end">
              <div
                className="relative h-full w-full overflow-hidden rounded-sm"
                style={{ background: meta.panel }}
              >
                <div className="absolute bottom-5 left-5 h-20 w-20 rounded-full border-[10px] border-black/10" />
                <div
                  className="absolute right-4 top-4 h-10 w-10 rounded-full"
                  style={{ background: meta.accent, opacity: 0.7 }}
                />
                <div className="absolute bottom-4 right-4 h-1 w-14 rounded-full bg-black/15" />
              </div>
            </div>
          </div>
        )}
      </m.div>

      <m.div
        style={deviceStyle}
        className={`absolute bottom-[9%] right-[9%] flex h-[54%] w-[20%] flex-col overflow-hidden rounded-[13px] border-[3px] border-black/55 bg-[#202024] shadow-[0_24px_50px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-quiet group-hover/preview:translate-y-2 ${compact ? 'bottom-[8%]' : ''}`}
      >
        <div className="mx-auto mt-2 h-1 w-7 shrink-0 rounded-full bg-white/20" />
        {hasMobileImage ? (
          <div className="mx-1.5 mb-1.5 mt-2 flex-1 overflow-hidden rounded-[6px] bg-black/40">
            <img
              src={project.previewMobileImage}
              alt={`${project.title} mobile preview`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
        ) : (
          <>
            <div className="mx-2 mt-5 h-[35%] rounded-sm" style={{ background: meta.panel }} />
            <div className="mx-2 mt-3 h-1 rounded-full bg-white/30" />
            <div className="mx-2 mt-2 h-1 w-2/3 rounded-full bg-white/15" />
            <div
              className="mx-2 mt-6 h-7 rounded-full"
              style={{ background: meta.accent, opacity: 0.7 }}
            />
          </>
        )}
      </m.div>

      <span className="absolute bottom-5 left-6 font-mono text-[9px] uppercase tracking-meta text-white/35">
        Avenor / {project.id}
      </span>
    </div>
  );
}
