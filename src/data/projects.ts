import type { Project } from '@/types/project';

export const projects: Project[] = [
  {
    id: 'caju-craft',
    title: 'Caju Craft',
    client: 'Kocal Exim LLP',
    category: 'Commercial',
    year: 2026,
    summary:
      'A commercial brand and showcase web platform built to make product quality feel immediate, considered, and easy to trust.',
    challenge:
      'Kocal Exim LLP needed a digital presence that matched the craft of its cashew products but had no online storefront — orders arrived by phone and brand perception lagged behind product quality.',
    solution:
      'A modern storefront and brand platform with fast catalog browsing, clear product storytelling, and a lightweight content structure the team can extend themselves.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    outcome:
      'A polished storefront that loads in under a second and gives the brand a scalable foundation for future direct-to-customer sales.',
    featured: true,
    liveUrl: 'https://caju-craft.vercel.app/',
    previewDesktopImage: '/projects/caju-craft/hero-caju-craft.jpg',
    previewMobileImage: '/projects/caju-craft/products-catalog.jpg',
    gallery: [
      {
        src: '/projects/caju-craft/hero-caju-craft.jpg',
        alt: 'Caju Craft artisanal cashew hero showcase by Kocal Exim LLP',
        caption: 'Hero — Crunch Crave Artisanal Cashew',
      },
      {
        src: '/projects/caju-craft/products-catalog.jpg',
        alt: 'Caju Craft 8-flavour consumer pouch product catalog grid',
        caption: 'Product Catalog — 8 Flavoured Cashew Varieties',
      },
      {
        src: '/projects/caju-craft/brand-story-footer.jpg',
        alt: 'Caju Craft brand vision cards and Kocal Exim LLP footer',
        caption: 'Brand Vision & Contact Footer',
      },
    ],
  },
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
  },
  {
    id: 'reunion-global',
    title: 'Reunion Global',
    client: 'Reunion Global Pvt. Ltd.',
    category: 'Web Platforms',
    year: 2026,
    summary:
      'Hospitality and coastal villa stays platform showcasing curated beachfront properties, experiences, and direct booking inquiries.',
    challenge:
      'Reunion Global needed a unified digital platform to present diverse villas, beach stays, and dining experiences across coastal Karnataka while guiding guests toward direct bookings.',
    solution:
      'A structured web platform organizing curated stays, property highlights, and experience inquiries into an intuitive browsing flow built for conversion and partner onboarding.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    outcome:
      'A cohesive hospitality showcase that brings curated villa listings and direct guest inquiries into one clear digital front door.',
    featured: true,
    liveUrl: 'https://www.reunionglobal.in/',
    previewDesktopImage: '/projects/reunion-global/hero-oceanfront.jpg',
    previewMobileImage: '/projects/reunion-global/heritage-villa-exterior.jpg',
    gallery: [
      {
        src: '/projects/reunion-global/hero-oceanfront.jpg',
        alt: 'Reunion Global oceanfront balcony villa hero with availability booking bar',
        caption: 'Oceanfront Stays Hero & Live Availability Search',
      },
      {
        src: '/projects/reunion-global/hero-heritage-courtyard.jpg',
        alt: 'Reunion Global traditional courtyard villa hero showcase',
        caption: 'Heritage Courtyard Villa Showcase',
      },
      {
        src: '/projects/reunion-global/heritage-villa-exterior.jpg',
        alt: 'Reunion Global coastal laterite heritage villa exterior at dusk',
        caption: 'Coastal Laterite Heritage Villa — Exterior View',
      },
    ],
  },
  {
    id: 'param-events',
    title: 'Param Event Management',
    category: 'Commercial',
    year: 2026,
    summary:
      'High-conversion commercial agency website with a vivid portfolio, clear enquiry path, and responsive motion.',
    challenge:
      'Param relied on word of mouth with no way to showcase its portfolio or capture leads online, losing enquiries to competitors with stronger digital presence.',
    solution:
      'A conversion-focused marketing site with portfolio showcases, enquiry capture, and fluid responsive motion that communicates the agency’s production values.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    outcome:
      'A credible online front door that turns event enquiries into booked consultations without manual follow-up.',
    featured: true,
    liveUrl: 'https://www.parameventmgt.com/',
    previewDesktopImage: '/projects/param-events/hero-theme.jpg',
    previewMobileImage: '/projects/param-events/host-live-stage.jpg',
    gallery: [
      {
        src: '/projects/param-events/hero-theme.jpg',
        alt: 'Param Event Management hero banner — You Dream.. We Theme',
        caption: 'Hero — You Dream.. We Theme',
      },
      {
        src: '/projects/param-events/about-vision.jpg',
        alt: 'Param Event Management about section — We turn your vision into reality',
        caption: 'About & Event Highlights',
      },
      {
        src: '/projects/param-events/host-live-stage.jpg',
        alt: 'Param Event Management live stage host gallery',
        caption: 'Live on Stage — Host Showcase',
      },
    ],
  },
  {
    id: 'samanvay-udupi',
    title: 'Samanvay Luxury Boutique Hotel',
    category: 'Commercial',
    year: 2026,
    summary:
      'Boutique hotel web platform highlighting suites, pure vegetarian dining, banquet halls, and direct room reservations in Udupi.',
    challenge:
      'Travelers visiting Udupi needed a clear, trustworthy way to explore room categories, dining specialties, and event halls without relying solely on third-party aggregators.',
    solution:
      'A responsive hospitality site centered on room clarity, dining and banquet discovery, and streamlined direct reservation paths.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    outcome:
      'A refined digital presence tailored for leisure and business guests seeking direct booking convenience.',
    featured: true,
    liveUrl: 'https://www.samanvayudupi.com/',
    previewDesktopImage: '/projects/samanvay-udupi/suite-hero.jpg',
    previewMobileImage: '/projects/samanvay-udupi/dining-hero.jpg',
    gallery: [
      {
        src: '/projects/samanvay-udupi/suite-hero.jpg',
        alt: 'Samanvay Luxury Boutique Hotel suite room hero showcase',
        caption: 'Luxury Suite & Direct Booking Hero',
      },
      {
        src: '/projects/samanvay-udupi/dining-hero.jpg',
        alt: 'Samanvay Luxury Boutique Hotel vegetarian dining hall showcase',
        caption: 'Dining Experience & Amenities Showcase',
      },
    ],
  },
  {
    id: 'cafe-coffee-day',
    title: 'Café Coffee Day',
    category: 'Commercial',
    year: 2026,
    summary:
      'Commercial café brand web experience connecting menu discovery, café locator journeys, and consumer storytelling.',
    challenge:
      'Serving a nationwide café audience requires fast browsing across beverage menus, store discovery, and brand campaigns on mobile and desktop.',
    solution:
      'A high-visibility commercial web experience structured around visual menu discovery, store navigation, and responsive brand storytelling.',
    stack: ['React', 'TypeScript', 'Web Platform'],
    outcome:
      'An accessible, responsive digital storefront built for everyday consumer exploration across devices.',
    featured: true,
    liveUrl: 'https://www.cafecoffeeday.com/',
    previewDesktopImage: '/projects/cafe-coffee-day/hero-coffee.jpg',
    previewMobileImage: '/projects/cafe-coffee-day/big-burger-oclock.jpg',
    gallery: [
      {
        src: '/projects/cafe-coffee-day/store-locator-page.jpg',
        alt: 'Café Coffee Day Café Finder and Store Locator full page screenshot',
        caption: 'Store Locator & Full Website Experience',
      },
      {
        src: '/projects/cafe-coffee-day/hero-coffee.jpg',
        alt: 'Café Coffee Day hero banner — A lot can happen over coffee',
        caption: 'Brand Hero — A lot can happen over Coffee',
      },
      {
        src: '/projects/cafe-coffee-day/hot-classics-menu.jpg',
        alt: 'Café Coffee Day Hot Classics beverage and tea menu showcase',
        caption: 'Hot Classics & Teas Menu Showcase',
      },
      {
        src: '/projects/cafe-coffee-day/coffee-legacy.jpg',
        alt: 'Café Coffee Day Coffee Legacy Since 1870 heritage section',
        caption: 'Heritage Story — Coffee Legacy Since 1870',
      },
      {
        src: '/projects/cafe-coffee-day/big-burger-oclock.jpg',
        alt: 'Café Coffee Day Big Burger O’Clock food menu campaign',
        caption: 'Food Menu — Big Burger O’Clock',
      },
      {
        src: '/projects/cafe-coffee-day/safer-world-hygiene.jpg',
        alt: 'Café Coffee Day hygiene and safety practices section',
        caption: 'Safety & Hygiene Standards',
      },
      {
        src: '/projects/cafe-coffee-day/retail-blends.jpg',
        alt: 'Café Coffee Day Filta Fresh Classic and Dark Forest retail blends',
        caption: 'Retail Coffee Range — Filta Fresh & Dark Forest',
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
  {
    id: 'voiceguard',
    title: 'VoiceGuard',
    category: 'AI & Products',
    year: 2026,
    summary:
      'Voice-activated mobile safety app built for fast, discreet assistance when every second matters.',
    challenge:
      'Safety tools often ask for too much interaction in the moments when users have the least capacity to navigate a screen.',
    solution:
      'A React Native experience with voice-triggered actions, focused emergency flows, and Firebase-backed event delivery.',
    stack: ['React Native', 'Firebase', 'Voice UX'],
    outcome: 'A calm, accessible safety layer that keeps the critical action close at hand.',
    featured: false,
  },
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
  },
];

const featuredOrder = [
  'param-events',
  'caju-craft',
  'cafe-coffee-day',
  'reunion-global',
  'samanvay-udupi',
] as const;

export const featuredProjects = featuredOrder
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is Project => Boolean(project));

export const archiveProjects = projects.filter(
  (project) => !featuredOrder.includes(project.id as (typeof featuredOrder)[number]),
);
export const liveDemoProjects = projects.filter((project) => Boolean(project.liveUrl));
