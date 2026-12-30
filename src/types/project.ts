import type { MotionValue } from 'framer-motion';

export type ProjectCategory = 'Web Platforms' | 'AI & Products' | 'Commercial';

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  client?: string;
  category: ProjectCategory;
  year: number;
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  outcome: string;
  featured: boolean;
  liveUrl?: string;
  previewDesktopImage?: string;
  previewMobileImage?: string;
  gallery?: ProjectGalleryItem[];
}

export interface PreviewMeta {
  background: string;
  panel: string;
  accent: string;
  label: string;
}

export interface ParallaxStyle {
  y?: MotionValue<number>;
  scale?: MotionValue<number>;
  opacity?: MotionValue<number>;
}
