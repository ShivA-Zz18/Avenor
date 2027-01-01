import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { site } from '@/config/site';
import { jumpToSection } from '@/hooks/useLenis';

const delayStyle = (ms: number): CSSProperties => ({ '--delay': `${ms}ms` }) as CSSProperties;

const wavePaths = [
  'M-80 420 C 180 260, 420 560, 720 380 S 1220 200, 1520 340',
  'M-80 465 C 200 305, 440 605, 740 425 S 1240 245, 1520 385',
  'M-80 510 C 220 350, 460 650, 760 470 S 1260 290, 1520 430',
  'M-80 555 C 240 395, 480 695, 780 515 S 1280 335, 1520 475',
  'M-80 600 C 260 440, 500 740, 800 560 S 1300 380, 1520 520',
  'M-80 320 C 210 180, 460 450, 750 280 S 1200 130, 1520 250',
  'M-80 275 C 230 135, 480 405, 770 235 S 1220 85, 1520 205',
];

export default function Hero() {
  return (
    <section
      id="top"
      className="sticky top-0 z-10 flex h-[100svh] min-h-[100svh] w-full items-center justify-center overflow-hidden bg-obsidian"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_0%,rgba(0,212,255,0.12),transparent_70%)]" />

      <svg
        className="contour-line pointer-events-none absolute inset-0 h-full w-full opacity-[0.12] md:opacity-[0.18]"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        {wavePaths.map((d, idx) => (
          <path
            key={d}
            d={d}
            stroke="#00D4FF"
            strokeWidth={idx % 2 === 0 ? '1' : '0.7'}
            strokeOpacity={0.5 + (idx % 3) * 0.2}
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-16 text-center">
        <span
          style={delayStyle(0)}
          className="hero-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1 text-xs font-medium tracking-wide text-zinc-200"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          {site.hero.kicker}
        </span>

        <div className="mt-8 overflow-hidden pb-2">
          <h1
            style={delayStyle(120)}
            className="hero-line-reveal font-display text-5xl font-normal italic leading-[1.05] tracking-tight text-white md:text-7xl lg:text-[82px]"
          >
            {site.hero.headline}
          </h1>
        </div>

        <p
          style={delayStyle(220)}
          className="hero-fade-up mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg"
        >
          {site.hero.subcopy}
        </p>

        <div style={delayStyle(300)} className="hero-fade-up mt-10">
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              jumpToSection('#contact');
            }}
            className="focus-ring group inline-flex h-12 items-center gap-2.5 rounded-full bg-signal px-7 text-sm font-semibold text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(0,212,255,0.4)]"
          >
            Start a Project
            <ArrowRight
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
