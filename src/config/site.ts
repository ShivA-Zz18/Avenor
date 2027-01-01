export const site = {
  name: 'Avenor',
  wordmark: 'Avenor',
  logo: '/avenor-emblem.png',
  email: 'shivakarkala18@gmail.com',
  inquiryEmail: 'helloavenor1@gmail.com',
  phone: '+91 94812 90878',
  phoneHref: 'tel:+919481290878',
  whatsappNumber: '919481290878',
  location: 'Karnataka, India — Working Globally',
  responseTime: 'Replies within 1 business day',
  availability: 'Available for Q1 2027 projects',
  social: {
    github: 'https://github.com/ShivA-Zz18',
    linkedin: 'https://www.linkedin.com/in/shiva-kumar-9964b6234/',
  },
  hero: {
    kicker: 'Our Work • Websites',
    headline: 'Crafted for the Digital World',
    subcopy:
      'An independent engineering studio building scalable websites, mobile apps, and intelligent digital products—engineered for speed, depth, and lasting growth.',
  },
  philosophy:
    'No layers. No theatre. Just direct senior engineering from first architecture diagram to deployed release — with every decision made for clarity, speed, and the long term.',
  techStack: [
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'MongoDB',
    'PostgreSQL',
    'React Native',
    'Tailwind CSS',
    'Vercel',
  ],
} as const;

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#capabilities' },
  { label: 'Our Work', href: '#work' },
  { label: 'Archive', href: '#archive' },
  { label: 'Process', href: '#process' },
  { label: 'Contact Us', href: '#contact' },
] as const;

export const capabilities = [
  {
    number: '01',
    title: 'Scalable Web Platforms',
    description:
      'Commercial sites, SaaS dashboards, dynamic portals, and high-performance frontends engineered to move at the speed of the business.',
    tags: ['SaaS', 'Commerce', 'Performance'],
  },
  {
    number: '02',
    title: 'Mobile & Cross-Platform Apps',
    description:
      'Fluid iOS, Android, and web applications with modern architectures, real-time sync, and interfaces people want to return to.',
    tags: ['React Native', 'Real-time', 'Product UX'],
  },
  {
    number: '03',
    title: 'Tech Products & AI Systems',
    description:
      'End-to-end MVPs, workflow automation, RAG tools, and API ecosystems designed to become durable products — not disposable demos.',
    tags: ['MVPs', 'RAG / LLM', 'Automation'],
  },
] as const;

export const process = [
  {
    number: '01',
    title: 'Discovery & Scope',
    description: 'Goals, constraints, users, and a focused architecture plan.',
  },
  {
    number: '02',
    title: 'System Design',
    description: 'Wireframes, system language, and responsive product prototypes.',
  },
  {
    number: '03',
    title: 'Engineering & QA',
    description: 'Clean engineering, performance budgets, and rigorous QA.',
  },
  {
    number: '04',
    title: 'Launch & Scale',
    description: 'Launch, observe, hand over, and keep making it better.',
  },
] as const;

export const metrics = [
  { value: '100%', label: 'Custom architecture' },
  { value: '< 1s', label: 'Load targets' },
  { value: 'E2E', label: 'Design to deployment' },
] as const;

export const projectTypes = [
  'Website',
  'Mobile App',
  'Tech Product / MVP',
  'AI Integration',
] as const;

export const budgetRanges = [
  'Under $5k',
  '$5k – $15k',
  '$15k – $40k',
  '$40k+',
  'Not sure yet',
] as const;
