import { m, type MotionValue } from 'framer-motion';
import { defaultPreviewMeta, projectPreviewMeta } from '@/data/projectPreviews';
import type { Project } from '@/types/project';

interface ShowcaseMockupProps {
  project: Project;
  variant: 'phones' | 'collage';
  primaryY?: MotionValue<number>;
  secondaryY?: MotionValue<number>;
  tertiaryY?: MotionValue<number>;
  glowOpacity?: MotionValue<number>;
}

interface ScreenSlide {
  src: string;
  alt: string;
}

function getSlides(project: Project): ScreenSlide[] {
  if (project.gallery && project.gallery.length > 0) {
    return project.gallery.map((item) => ({ src: item.src, alt: item.alt }));
  }

  const fallback: ScreenSlide[] = [];
  if (project.previewDesktopImage) {
    fallback.push({
      src: project.previewDesktopImage,
      alt: `${project.title} desktop preview`,
    });
  }
  if (project.previewMobileImage) {
    fallback.push({
      src: project.previewMobileImage,
      alt: `${project.title} mobile preview`,
    });
  }
  return fallback;
}

function PhoneScreen({ slide, label }: { slide: ScreenSlide; label: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-[#0b0c10]">
      <img
        src={slide.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 md:opacity-35 md:blur-md"
      />
      <div className="relative z-10 flex h-full flex-col justify-between p-2">
        <div className="mx-auto mt-1 h-3.5 w-16 rounded-full bg-black/90 ring-1 ring-white/10" />
        <div className="my-auto overflow-hidden rounded-[10px] border border-white/15 bg-black/60 shadow-2xl">
          <img
            src={slide.src}
            alt={slide.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full object-contain bg-black/80"
          />
        </div>
        <div className="pb-1 text-center">
          <span className="font-mono text-[7px] uppercase tracking-meta text-white/50">
            {label}
          </span>
          <div className="mx-auto mt-1.5 h-1 w-14 rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}

function PhoneStackMockup({
  project,
  slides,
  label,
  primaryY,
  secondaryY,
  tertiaryY,
  glowOpacity,
}: {
  project: Project;
  slides: ScreenSlide[];
  label: string;
  primaryY?: MotionValue<number>;
  secondaryY?: MotionValue<number>;
  tertiaryY?: MotionValue<number>;
  glowOpacity?: MotionValue<number>;
}) {
  const first = slides[0];
  const second = slides[1] ?? slides[0];
  const third = slides[2] ?? slides[1] ?? slides[0];

  return (
    <div className="relative mx-auto flex aspect-[4/3.6] w-full max-w-[540px] items-center justify-center sm:aspect-[4/3.4]">
      <m.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/60 blur-[90px] md:block"
      />

      {third && (
        <m.div
          style={{ y: tertiaryY }}
          className="absolute bottom-[4%] right-[8%] z-10 w-[40%] origin-bottom-left rotate-[30deg] rounded-[28px] border-[5px] border-[#1c1e24] bg-[#0a0b0e] p-0.5 shadow-[0_30px_70px_rgba(0,0,0,0.75)] ring-1 ring-white/[0.12] transition-transform duration-700 ease-quiet group-hover/visual:rotate-[26deg] group-hover/visual:translate-x-2"
        >
          <div className="aspect-[9/16]">
            <PhoneScreen slide={third} label={project.title} />
          </div>
        </m.div>
      )}

      {second && (
        <m.div
          style={{ y: secondaryY }}
          className="absolute bottom-[10%] left-[31%] z-20 w-[41%] rounded-[28px] border-[5px] border-[#202229] bg-[#0b0c10] p-0.5 shadow-[0_35px_85px_rgba(0,0,0,0.8)] ring-1 ring-white/[0.14] transition-transform duration-700 ease-quiet group-hover/visual:-translate-y-2"
        >
          <div className="aspect-[9/16]">
            <PhoneScreen slide={second} label={label} />
          </div>
        </m.div>
      )}

      {first && (
        <m.div
          style={{ y: primaryY }}
          className="relative z-30 -ml-[28%] -mt-[8%] w-[48%] rounded-[30px] border-[6px] border-[#23252d] bg-[#0d0e13] p-0.5 shadow-[0_40px_100px_rgba(0,0,0,0.88)] ring-1 ring-white/[0.18] transition-transform duration-700 ease-quiet group-hover/visual:-translate-y-3"
        >
          <div className="aspect-[9/16]">
            <PhoneScreen slide={first} label={label} />
          </div>
        </m.div>
      )}
    </div>
  );
}

function BrowserCollageMockup({
  project,
  slides,
  label,
  primaryY,
  secondaryY,
  tertiaryY,
  glowOpacity,
}: {
  project: Project;
  slides: ScreenSlide[];
  label: string;
  primaryY?: MotionValue<number>;
  secondaryY?: MotionValue<number>;
  tertiaryY?: MotionValue<number>;
  glowOpacity?: MotionValue<number>;
}) {
  const s0 = slides[0];
  const s1 = slides[1] ?? slides[0];
  const s2 = slides[2] ?? slides[0];
  const s3 = slides[3] ?? slides[1] ?? slides[0];
  const monitorSlide = slides[4] ?? slides[0];

  return (
    <div
      className="relative mx-auto aspect-[16/11] w-full max-w-[660px]"
      style={{ perspective: '1300px' }}
    >
      <m.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/50 blur-[95px] md:block"
      />

      {s1 && (
        <m.div style={{ y: secondaryY }} className="absolute left-[18%] top-[2%] z-20 w-[37%]">
          <div
            style={{ transform: 'rotateY(-18deg) rotateX(6deg)' }}
            className="overflow-hidden rounded-[6px] border border-white/20 bg-[#0d0f14] shadow-[0_28px_70px_rgba(0,0,0,0.65)] transition-transform duration-700 ease-quiet group-hover/visual:-translate-y-2"
          >
            <img
              src={s1.src}
              alt={s1.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-contain bg-[#0d0f14]"
            />
          </div>
        </m.div>
      )}

      {s2 && (
        <m.div style={{ y: tertiaryY }} className="absolute right-[10%] top-[6%] z-20 w-[38%]">
          <div
            style={{ transform: 'rotateY(-14deg) rotateX(5deg)' }}
            className="overflow-hidden rounded-[6px] border border-white/20 bg-[#0d0f14] shadow-[0_28px_70px_rgba(0,0,0,0.65)] transition-transform duration-700 ease-quiet group-hover/visual:-translate-y-1"
          >
            <img
              src={s2.src}
              alt={s2.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-contain bg-[#0d0f14]"
            />
          </div>
        </m.div>
      )}

      {s3 && (
        <m.div style={{ y: primaryY }} className="absolute left-[31%] top-[34%] z-10 w-[36%]">
          <div
            style={{ transform: 'rotateY(-16deg) rotateX(4deg)' }}
            className="overflow-hidden rounded-[6px] border border-white/20 bg-[#0d0f14] shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
          >
            <img
              src={s3.src}
              alt={s3.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-contain bg-[#0d0f14]"
            />
          </div>
        </m.div>
      )}

      {s0 && (
        <m.div style={{ y: primaryY }} className="absolute bottom-[14%] left-[2%] z-30 w-[34%]">
          <div
            style={{ transform: 'rotateY(-18deg) rotateX(5deg)' }}
            className="overflow-hidden rounded-[6px] border border-white/25 bg-[#0d0f14] shadow-[0_32px_75px_rgba(0,0,0,0.75)] transition-transform duration-700 ease-quiet group-hover/visual:-translate-x-1 group-hover/visual:-translate-y-2"
          >
            <img
              src={s0.src}
              alt={s0.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-contain bg-[#0d0f14]"
            />
          </div>
        </m.div>
      )}

      {monitorSlide && (
        <m.div
          style={{ y: secondaryY }}
          className="absolute bottom-[5%] right-0 z-40 flex w-[41%] flex-col items-center transition-transform duration-700 ease-quiet group-hover/visual:translate-y-[-6px]"
        >
          <div className="w-full overflow-hidden rounded-[8px] border-[4px] border-[#e6e7ec] bg-[#0b0c10] shadow-[0_35px_90px_rgba(0,0,0,0.85)]">
            <img
              src={monitorSlide.src}
              alt={`${project.title} desktop monitor showcase`}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-contain bg-[#0b0c10]"
            />
            <div className="flex h-3 items-center justify-center bg-[#e6e7ec]">
              <span className="h-1 w-1 rounded-full bg-black/25" />
            </div>
          </div>
          <div className="h-6 w-[18%] bg-gradient-to-b from-[#cfd1d8] to-[#f1f2f5]" />
          <div className="h-1.5 w-[38%] rounded-full bg-gradient-to-r from-[#b9bcc4] via-[#f5f6f8] to-[#b9bcc4] shadow-[0_6px_14px_rgba(0,0,0,0.65)]" />
        </m.div>
      )}

      <span className="absolute bottom-0 left-2 font-mono text-[9px] uppercase tracking-meta text-white/30">
        {label}
      </span>
    </div>
  );
}

export default function ShowcaseMockup({
  project,
  variant,
  primaryY,
  secondaryY,
  tertiaryY,
  glowOpacity,
}: ShowcaseMockupProps) {
  const meta = projectPreviewMeta[project.id] ?? defaultPreviewMeta;
  const slides = getSlides(project);

  if (variant === 'phones') {
    return (
      <PhoneStackMockup
        project={project}
        slides={slides}
        label={meta.label}
        primaryY={primaryY}
        secondaryY={secondaryY}
        tertiaryY={tertiaryY}
        glowOpacity={glowOpacity}
      />
    );
  }

  return (
    <BrowserCollageMockup
      project={project}
      slides={slides}
      label={meta.label}
      primaryY={primaryY}
      secondaryY={secondaryY}
      tertiaryY={tertiaryY}
      glowOpacity={glowOpacity}
    />
  );
}
