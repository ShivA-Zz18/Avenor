import { Fragment, createRef, useMemo, type ReactNode } from 'react';
import ProjectCurtain from '@/components/sections/work/ProjectCurtain';
import { featuredProjects } from '@/data/projects';
import type { Project } from '@/types/project';

interface WorkCurtainsProps {
  onOpen: (project: Project) => void;
  onPreloadDrawer: () => void;
  children: ReactNode;
}

export default function WorkCurtains({ onOpen, onPreloadDrawer, children }: WorkCurtainsProps) {
  const sentinelRefs = useMemo(() => featuredProjects.map(() => createRef<HTMLDivElement>()), []);

  return (
    <div id="work" className="relative">
      {featuredProjects.map((project, index) => (
        <Fragment key={project.id}>
          <ProjectCurtain
            project={project}
            index={index}
            coverRef={sentinelRefs[index]}
            onOpen={onOpen}
            onPreloadDrawer={onPreloadDrawer}
          />
          <div ref={sentinelRefs[index]} aria-hidden="true" className="pointer-events-none h-0" />
        </Fragment>
      ))}
      {children}
    </div>
  );
}
