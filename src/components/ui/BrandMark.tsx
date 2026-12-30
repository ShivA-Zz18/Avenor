import { site } from '@/config/site';

interface BrandMarkProps {
  size?: 'sm' | 'md';
  lazy?: boolean;
}

export default function BrandMark({ size = 'md', lazy = false }: BrandMarkProps) {
  const isMd = size === 'md';

  return (
    <a
      href="#top"
      aria-label={`${site.name} — Back to top`}
      className="focus-ring group inline-flex items-center gap-3 rounded-xl"
    >
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-white/[0.10] via-[#091016] to-signal/[0.16] ring-1 ring-white/20 shadow-[0_0_22px_rgba(0,212,255,0.22)] transition-all duration-300 group-hover:scale-105 group-hover:ring-signal/70 group-hover:shadow-[0_0_30px_rgba(0,212,255,0.45)] ${
          isMd ? 'h-10 w-12' : 'h-9 w-11'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(0,212,255,0.28),transparent_65%)]"
        />
        <img
          src={site.logo}
          alt=""
          width={256}
          height={122}
          loading={lazy ? 'lazy' : 'eager'}
          decoding="async"
          className={`relative z-10 object-contain brightness-125 contrast-125 mix-blend-screen transition-transform duration-300 group-hover:scale-105 ${
            isMd ? 'h-7 w-10' : 'h-6 w-9'
          }`}
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-semibold tracking-[-0.02em] text-white ${
            isMd ? 'text-[20px]' : 'text-[18px]'
          }`}
        >
          {site.wordmark}
          <span
            aria-hidden="true"
            className="text-signal drop-shadow-[0_0_10px_rgba(0,212,255,0.85)]"
          >
            .
          </span>
        </span>
        {isMd && (
          <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.22em] text-zinc-400 transition-colors duration-300 group-hover:text-signal/90">
            Studio
          </span>
        )}
      </span>
    </a>
  );
}
