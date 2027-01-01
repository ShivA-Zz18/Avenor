import { useEffect, useState } from 'react';
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';
import { navLinks } from '@/config/site';
import { EASE } from '@/constants/motion';
import { jumpToSection, pauseSmoothScroll, resumeSmoothScroll } from '@/hooks/useLenis';

const mobileLinks = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.06, duration: 0.45, ease: EASE },
  }),
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > 24;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    pauseSmoothScroll();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      resumeSmoothScroll();
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[90] border-b transition-colors duration-300 ${
        scrolled
          ? 'border-white/[0.12] bg-[#050505]/95 md:bg-[#050505]/80 md:backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 md:px-12"
        aria-label="Main"
      >
        <BrandMark size="md" />

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive = link.href === '#work';
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    jumpToSection(link.href);
                  }}
                  className={`focus-ring rounded-sm py-1 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-signal' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              jumpToSection('#contact');
            }}
            className="focus-ring group hidden h-10 items-center gap-2 rounded-full bg-signal px-5 text-sm font-semibold text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(0,212,255,0.35)] lg:inline-flex"
          >
            Start a Project
            <ArrowRight
              size={15}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="focus-ring rounded-sm p-2 text-white lg:hidden"
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 top-20 z-[89] bg-[#050505]/[0.98] lg:hidden"
          >
            <m.ul
              initial="hidden"
              animate="visible"
              className="mx-auto flex h-full max-w-7xl flex-col px-6 pt-8"
            >
              {navLinks.map((link, index) => (
                <m.li key={link.href} custom={index} variants={mobileLinks}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      jumpToSection(link.href, () => setOpen(false));
                    }}
                    className={`focus-ring block border-b border-white/[0.12] py-5 text-2xl font-medium ${
                      link.href === '#work' ? 'text-signal' : 'text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </m.li>
              ))}
              <m.li custom={navLinks.length} variants={mobileLinks} className="mt-8">
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    jumpToSection('#contact', () => setOpen(false));
                  }}
                  className="focus-ring inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-signal px-6 text-sm font-semibold text-obsidian"
                >
                  Start a Project
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </a>
              </m.li>
            </m.ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
