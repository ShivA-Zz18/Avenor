import { Suspense, lazy, useCallback, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig } from 'framer-motion';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import Footer from '@/components/layout/Footer';
import GrainOverlay from '@/components/layout/GrainOverlay';
import Navbar from '@/components/layout/Navbar';
import ScrollProgress from '@/components/layout/ScrollProgress';
import ScrollToTop from '@/components/layout/ScrollToTop';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import About from '@/components/sections/About';
import Capabilities from '@/components/sections/Capabilities';
import Contact from '@/components/sections/Contact';
import Hero from '@/components/sections/Hero';
import Process from '@/components/sections/Process';
import MoreInTheMakingCarousel from '@/components/sections/work/MoreInTheMakingCarousel';
import WorkCurtains from '@/components/sections/work/WorkCurtains';
import { archiveProjects } from '@/data/projects';
import { useLenis } from '@/hooks/useLenis';
import type { Project } from '@/types/project';

const loadMotionFeatures = () =>
  import('@/constants/motionFeatures').then((module) => module.default);
const loadCaseStudyDrawer = () => import('@/components/sections/work/CaseStudyDrawer');
const CaseStudyDrawer = lazy(loadCaseStudyDrawer);

export default function App() {
  useLenis();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const preloadDrawer = useCallback(() => {
    void loadCaseStudyDrawer();
  }, []);

  const handleClose = useCallback(() => {
    setActiveProject(null);
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={loadMotionFeatures} strict>
          <div className="min-h-[100svh] bg-obsidian text-text">
            <GrainOverlay />
            <ScrollProgress />
            <Navbar />
            <main>
              <Hero />
              <WorkCurtains onOpen={setActiveProject} onPreloadDrawer={preloadDrawer}>
                <div className="relative z-[70] overflow-x-clip border-t border-white/[0.08] bg-obsidian">
                  <MoreInTheMakingCarousel
                    projects={archiveProjects}
                    onOpen={setActiveProject}
                    onPreloadDrawer={preloadDrawer}
                  />
                  <Capabilities />
                  <Process />
                  <About />
                  <Contact />
                  <Footer />
                </div>
              </WorkCurtains>
            </main>
            <ScrollToTop />
            <WhatsAppButton />

            <Suspense fallback={null}>
              <AnimatePresence>
                {activeProject && <CaseStudyDrawer project={activeProject} onClose={handleClose} />}
              </AnimatePresence>
            </Suspense>
          </div>
        </LazyMotion>
      </MotionConfig>
    </ErrorBoundary>
  );
}
