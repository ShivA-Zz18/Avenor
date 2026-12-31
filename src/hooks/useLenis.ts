import { useEffect } from 'react';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;
let activeLocks = 0;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isTouchOrMobile(): boolean {
  return window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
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

export function scrollToTop(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0);
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

export function useLenis(): void {
  useEffect(() => {
    if (prefersReducedMotion() || isTouchOrMobile()) return;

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
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetId = href.slice(1);
      if (!targetId) return;

      const element = document.getElementById(targetId);
      if (!element) return;

      event.preventDefault();
      lenis.scrollTo(element, { offset: -80 });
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
