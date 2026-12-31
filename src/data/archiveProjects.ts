import { cajuCraftProject } from '@/data/featuredProjects';
import type { Project } from '@/types/project';

export const archiveProjects: Project[] = [
  {
    id: 'careerbridge-ai',
    title: 'CareerBridge AI',
    category: 'AI & Products',
    year: 2026,
    summary:
      'A full-stack AI placement readiness platform with resume scanning, skill-gap intelligence, diagnostic MCQs, and personalized learning roadmaps.',
    challenge:
      'Placement training was generic: every student received the same material regardless of their actual skill gaps, and counselors had no data to prioritize coaching time.',
    solution:
      'A MERN platform that parses resumes, runs adaptive MCQ diagnostics to map skill gaps, and generates personalized learning roadmaps that update as students progress.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'LLM APIs'],
    outcome:
      'Students train against their real gaps instead of a fixed syllabus, and counselors get a live readiness picture for every candidate.',
    featured: false,
    previewDesktopImage: '/projects/careerbridge-ai/resume-analysis.jpg',
    previewMobileImage: '/projects/careerbridge-ai/skill-diagnostic.jpg',
    gallery: [
      {
        src: '/projects/careerbridge-ai/resume-analysis.jpg',
        alt: 'CareerBridge AI Coach resume analysis and required skills extraction dashboard',
        caption: 'Step 2 — Resume Analysis & Skill Extraction',
      },
      {
        src: '/projects/careerbridge-ai/skill-diagnostic.jpg',
        alt: 'CareerBridge AI Skill Verification Diagnostic and readiness score breakdown',
        caption: 'Step 3 & 4 — Diagnostic Quiz & Skill Readiness',
      },
    ],
  },
  {
    id: 'lumina',
    title: 'LUMINA',
    category: 'Web Platforms',
    year: 2026,
    summary:
      'A multilingual civic-tech platform combining document analysis, hybrid RAG scheme discovery, grievance drafts, and a voice assistant.',
    challenge:
      'Government schemes and grievance processes are documented in dense, English-heavy text that excludes many citizens — especially those who think and speak in regional languages.',
    solution:
      'A multilingual platform that analyzes documents, finds relevant schemes through a hybrid RAG pipeline, drafts grievances and RTI applications, and offers a voice assistant for low-literacy users.',
    stack: ['React', 'Node.js', 'Hybrid RAG', 'Vector Search', 'TTS / STT'],
    outcome:
      'Citizens can discover entitlements and file grievances in their own language, turning hours of form-fighting into a guided conversation.',
    featured: false,
    previewDesktopImage: '/projects/lumina/lumina-home.jpg',
    gallery: [
      {
        src: '/projects/lumina/lumina-home.jpg',
        alt: 'LUMINA AI-powered multilingual civic-tech platform home dashboard',
        caption: 'Home — Document Analyzer, Job Finder, Voice AI, Grievance & Scheme Finder',
      },
    ],
  },
  {
    id: 'karkala-painting',
    title: 'Karkala Painting Constructions',
    category: 'Commercial',
    year: 2026,
    summary:
      'Modern construction brand and enquiry platform designed around trust, craft, and a faster path to a quote.',
    challenge:
      'A strong local construction business needed a digital identity that could communicate its finish quality and collect serious project enquiries.',
    solution:
      'A focused brand platform that pairs a visual project library with service clarity, proof points, and a direct enquiry flow.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    outcome:
      'A more confident first impression and a cleaner pipeline from discovery to conversation.',
    featured: false,
    liveUrl: 'https://karkala-artistry-pro.vercel.app/',
    previewDesktopImage: '/projects/karkala-painting/hero-kpc.jpg',
    previewMobileImage: '/projects/karkala-painting/colour-studio.jpg',
    gallery: [
      {
        src: '/projects/karkala-painting/hero-kpc.jpg',
        alt: 'Karkala Painting Constructions hero banner and residential project showcase',
        caption: 'Hero — Construction & Painting Showcase',
      },
      {
        src: '/projects/karkala-painting/colour-studio.jpg',
        alt: 'Karkala Painting Constructions interactive Colour Studio shade preview tool',
        caption: 'Colour Studio — Live Shade Preview',
      },
      {
        src: '/projects/karkala-painting/estimate-contact.jpg',
        alt: 'Karkala Painting Constructions free estimate form and contact footer',
        caption: 'Free Estimate Request & Contact',
      },
    ],
  },
  { ...cajuCraftProject, featured: false },
  {
    id: 'pet-adoption',
    title: 'Pet Adoption Platform',
    category: 'Web Platforms',
    year: 2026,
    summary:
      'Full-stack MERN marketplace with live search, richer pet profiles, and less friction between people and the right match.',
    challenge:
      'Adoption listings were fragmented and difficult to search, making good matches depend on timing and manual coordination.',
    solution:
      'A responsive marketplace with live filters, structured profiles, and a more human, guided path to adoption enquiries.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    outcome: 'A searchable, approachable home for animals waiting to be found.',
    featured: false,
    previewDesktopImage: '/projects/pet-adoption/hero-forever-family.jpg',
    previewMobileImage: '/projects/pet-adoption/search-featured-pets.jpg',
    gallery: [
      {
        src: '/projects/pet-adoption/hero-forever-family.jpg',
        alt: 'Adopt a Pet hero banner — A Forever Family For Pets In Need',
        caption: 'Hero — A Forever Family For Pets In Need',
      },
      {
        src: '/projects/pet-adoption/search-featured-pets.jpg',
        alt: 'Pet adoption shelter search filters and Featured Pets grid',
        caption: 'Shelter Search & Featured Pets',
      },
      {
        src: '/projects/pet-adoption/shelters-adoption-journey.jpg',
        alt: 'Partner shelters and 3-step adoption journey overview',
        caption: 'Partner Shelters & Adoption Journey',
      },
    ],
  },
  {
    id: 'techotsav-2026',
    title: 'Techotsav 2026',
    category: 'Commercial',
    year: 2026,
    summary:
      'Inter-college IT fest platform with fluid motion, event discovery, and a clear registration experience.',
    challenge:
      'A multi-event festival needed one fast, memorable destination for schedules, registrations, and updates across devices.',
    solution:
      'A responsive event system with a strong visual hierarchy, fluid transitions, and a registration path that stays focused.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    outcome: 'A more energetic event presence with less navigation and more participation.',
    featured: false,
    liveUrl: 'https://techotsav22026.vercel.app/',
    previewDesktopImage: '/projects/techotsav-2026/hero-techotsav.jpg',
    previewMobileImage: '/projects/techotsav-2026/events-terminal.jpg',
    gallery: [
      {
        src: '/projects/techotsav-2026/hero-techotsav.jpg',
        alt: 'Techotsav 2026 hero banner with countdown timer and event details',
        caption: 'Hero — Into The Techno Verse & Countdown',
      },
      {
        src: '/projects/techotsav-2026/events-terminal.jpg',
        alt: 'Techotsav 2026 Events Terminal showcasing 7 inter-college competitions',
        caption: 'Events Terminal — 7 Competitions Grid',
      },
    ],
  },
  {
    id: 'face-attendance',
    title: 'Face Recognition Attendance',
    category: 'AI & Products',
    year: 2026,
    summary:
      'Computer-vision attendance system that turns a repetitive administrative task into a dependable automated workflow.',
    challenge:
      'Manual attendance consumed time, introduced errors, and gave teams little useful history to work with.',
    solution:
      'A computer-vision workflow that recognizes faces, records attendance, and presents a clear operational view for administrators.',
    stack: ['Python', 'Computer Vision', 'React'],
    outcome: 'Less administrative repetition and a more reliable record of presence.',
    featured: false,
    previewDesktopImage: '/projects/face-attendance/hero-attendance.jpg',
    previewMobileImage: '/projects/face-attendance/employee-enrollment.jpg',
    gallery: [
      {
        src: '/projects/face-attendance/hero-attendance.jpg',
        alt: 'Face recognition attendance system mobile clock-in verification screen',
        caption: 'Face Recognition Clock-In & Timesheet Verification',
      },
      {
        src: '/projects/face-attendance/employee-enrollment.jpg',
        alt: 'Multi-angle AI face enrollment setup workflow on mobile',
        caption: 'One-Time Multi-Angle Face Enrollment',
      },
      {
        src: '/projects/face-attendance/anti-spoofing-kiosk.jpg',
        alt: 'Kiosk anti-spoofing liveness detection and match control settings',
        caption: 'Anti-Spoofing Kiosk & Match Controls',
      },
    ],
  },
];
