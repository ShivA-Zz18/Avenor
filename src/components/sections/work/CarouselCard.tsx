import { defaultPreviewMeta, projectPreviewMeta } from '@/data/projectPreviews';
import type { Project } from '@/types/project';
import { getSafeExternalUrl } from '@/utils/url';

function getCardHost(liveUrl?: string, fallback?: string): string {
  const safe = getSafeExternalUrl(liveUrl);
  if (!safe) return fallback ?? 'avenor.studio';
  try {
    return new URL(safe).hostname.replace(/^www\./, '');
  } catch {
    return fallback ?? 'avenor.studio';
  }
}

export function CardChromeBar({
  project,
  compact = false,
  showLiveBadge = false,
}: {
  project: Project;
  compact?: boolean;
  showLiveBadge?: boolean;
}) {
  const isLive = showLiveBadge && Boolean(getSafeExternalUrl(project.liveUrl));

  return (
    <div
      className={`flex items-center gap-1.5 border-b border-white/[0.08] bg-[#101216] ${
        compact ? 'h-7 px-3' : 'h-8 px-3.5'
      }`}
    >
      <span className={`${compact ? 'h-1.5 w-1.5' : 'h-2 w-2'} rounded-full bg-white/20`} />
      <span className={`${compact ? 'h-1.5 w-1.5' : 'h-2 w-2'} rounded-full bg-white/15`} />
      <span className={`${compact ? 'h-1.5 w-1.5' : 'h-2 w-2'} rounded-full bg-white/10`} />
      <span
        className={`truncate font-mono text-zinc-500 ${
          compact ? 'ml-auto text-[9px]' : 'ml-2 text-[10px] tracking-tight'
        }`}
      >
        {getCardHost(project.liveUrl, project.category)}
      </span>
      {isLive && (
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-signal/30 bg-signal/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-meta text-signal">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          Live
        </span>
      )}
    </div>
  );
}

export function CardMedia({ project, eager = false }: { project: Project; eager?: boolean }) {
  const meta = projectPreviewMeta[project.id] ?? defaultPreviewMeta;
  const imageSrc = project.previewDesktopImage ?? project.gallery?.[0]?.src;

  if (imageSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#090b0f]">
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          className="pointer-events-none absolute inset-0 hidden h-full w-full scale-110 select-none object-cover opacity-35 blur-2xl md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(5,5,7,0.65)_100%)]"
        />
        <img
          src={imageSrc}
          alt={`${project.title} preview`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          className="relative z-10 h-full w-full select-none object-contain p-1.5 sm:p-2 md:p-2.5"
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-full w-full flex-col justify-between p-5 md:p-7"
      style={{ background: meta.background }}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-meta text-white/50">
          {meta.label}
        </span>
        <span className="font-mono text-[10px] text-white/40">{project.year}</span>
      </div>
      <div
        className="relative mx-auto my-auto flex h-24 w-24 items-center justify-center rounded-2xl border border-white/10"
        style={{ background: meta.panel }}
      >
        <span className="h-10 w-10 rounded-full opacity-80" style={{ background: meta.accent }} />
      </div>
      <span className="font-mono text-[10px] uppercase tracking-meta text-white/40">
        {project.category}
      </span>
    </div>
  );
}
