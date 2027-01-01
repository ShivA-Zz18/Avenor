import { useEffect } from 'react';
import Lenis from 'lenis';

const NAV_OFFSET_PX = 80;
const SHORT_SCROLL_VIEWPORTS = 1.5;
const SHORT_SCROLL_DURATION_S = 0.45;

let activeLenis: Lenis | null = null;
let activeLocks = 0;
let jumpCleanupTimer: number | null = null;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isTouchOrMobile(): boolean {
  return window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
}

function triggerJumpEffects(): void {
  const root = document.documentElement;
  const main = document.querySelector('main');

  root.classList.add('is-jumping');
  if (main) {
    main.classList.remove('jump-settle');
    void main.offsetWidth;
    main.classList.add('jump-settle');
  }

  if (jumpCleanupTimer !== null) {
    window.clearTimeout(jumpCleanupTimer);
  }

  jumpCleanupTimer = window.setTimeout(() => {
    root.classList.remove('is-jumping');
    main?.classList.remove('jump-settle');
    jumpCleanupTimer = null;
  }, 200);
}

function getTargetY(idOrTop: string): number | null {
  const cleanId = idOrTop.replace(/^#/, '');
  if (!cleanId || cleanId === 'top') return 0;

  const element = document.getElementById(cleanId);
  if (!element) return null;

  return Math.max(0, element.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX);
}

export function pauseSmoothScroll(): void {
  activeLocks += 1;
  if (activeLocks === 1) {
    activeLenis?.stop();
  }
}

export function resumeSmoothScroll(): void {
  activeLocks = Math.max(0, activeLocks - 1);
  if (activeLocks === 0) {
    activeLenis?.start();
  }
}

export function jumpToSection(idOrTop: string, onBeforeJump?: () => void): void {
  const targetY = getTargetY(idOrTop);
  if (targetY === null) return;

  const execute = () => {
    const distance = Math.abs(targetY - window.scrollY);
    const shouldInstantJump =
      prefersReducedMotion() || distance > SHORT_SCROLL_VIEWPORTS * window.innerHeight;

    if (shouldInstantJump) {
      triggerJumpEffects();
      if (activeLenis) {
        activeLenis.scrollTo(targetY, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: targetY, behavior: 'instant' });
      }
      return;
    }

    if (activeLenis) {
      activeLenis.scrollTo(targetY, { duration: SHORT_SCROLL_DURATION_S });
    } else {
      window.scrollTo({ top: targetY, behavior: 'auto' });
    }
  };

  if (onBeforeJump) {
    onBeforeJump();
    window.requestAnimationFrame(() => {
      document.body.style.overflow = '';
      execute();
    });
    return;
  }

  execute();
}

export function scrollToTop(): void {
  jumpToSection('top');
}

export function useLenis(): void {
  useEffect(() => {
    if (prefersReducedMotion() || isTouchOrMobile() || activeLenis) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
    });

    activeLenis = lenis;
    if (activeLocks > 0) {
      lenis.stop();
    }

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetId = href.slice(1);
      if (targetId && targetId !== 'top' && !document.getElementById(targetId)) return;

      event.preventDefault();
      jumpToSection(href);
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);
}
