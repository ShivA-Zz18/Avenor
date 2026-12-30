import { useState } from 'react';
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import { EASE } from '@/constants/motion';
import { scrollToTop } from '@/hooks/useLenis';

export default function ScrollToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > window.innerHeight * 0.85;
    setVisible((prev) => (prev === next ? prev : next));
  });

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="focus-ring fixed bottom-6 right-6 z-[90] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-obsidian/80 text-white backdrop-blur-md transition-colors duration-200 hover:border-signal hover:text-signal"
        >
          <ChevronUp size={18} strokeWidth={1.75} aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
