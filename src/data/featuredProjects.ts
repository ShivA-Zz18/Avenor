import type { Project } from '@/types/project';

export const cajuCraftProject: Project = {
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
};

export const featuredProjects: Project[] = [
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
        src: '/projects/param-events/host-profile.jpg',
        alt: 'Param Event Management emcee profile — Param Bharadwaj',
        caption: 'Emcee Profile — Param Bharadwaj',
      },
      {
        src: '/projects/param-events/watch-in-action.jpg',
        alt: 'Param Event Management video reel grid — Watch Param in Action',
        caption: 'Watch Param in Action — Event Reels',
      },
      {
        src: '/projects/param-events/contact-booking.jpg',
        alt: 'Param Event Management booking inquiry form and footer',
        caption: 'Book Your Date — WhatsApp Inquiry & Footer',
      },
      {
        src: '/projects/param-events/host-live-stage.jpg',
        alt: 'Param Event Management live stage host gallery',
        caption: 'Live on Stage — Host Showcase',
      },
    ],
  },
  cajuCraftProject,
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
        src: '/projects/reunion-global/experiences-candlelight.jpg',
        alt: 'Reunion Global experiences and Mattu Beach candlelight dinner section',
        caption: 'Curated Experiences & Candlelight Dinner in Udupi',
      },
      {
        src: '/projects/reunion-global/hero-heritage-courtyard.jpg',
        alt: 'Reunion Global traditional courtyard villa hero showcase',
        caption: 'Heritage Courtyard Villa Showcase',
      },
      {
        src: '/projects/reunion-global/villa-living-room.jpg',
        alt: 'Reunion Global spacious villa living room interior hero',
        caption: 'Coastal Villa Living Room Interior',
      },
      {
        src: '/projects/reunion-global/chandelier-lounge.jpg',
        alt: 'Reunion Global chandelier heritage lounge interior hero',
        caption: 'Heritage Lounge & Chandelier Interior',
      },
      {
        src: '/projects/reunion-global/heritage-villa-exterior.jpg',
        alt: 'Reunion Global coastal laterite heritage villa exterior at dusk',
        caption: 'Coastal Laterite Heritage Villa — Exterior View',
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
        src: '/projects/samanvay-udupi/lobby-hero.jpg',
        alt: 'Samanvay Luxury Boutique Hotel grand lobby interior showcase',
        caption: 'Grand Lobby & Reception Showcase',
      },
      {
        src: '/projects/samanvay-udupi/culinary-dining.jpg',
        alt: 'Samanvay Luxury Boutique Hotel vegetarian culinary dining feature',
        caption: 'Culinary Vegetarianism — Dining Story',
      },
      {
        src: '/projects/samanvay-udupi/footworks-spa.jpg',
        alt: 'Samanvay Luxury Boutique Hotel Footworks spa and wellness lounge',
        caption: 'Footworks Spa & Wellness Lounge',
      },
      {
        src: '/projects/samanvay-udupi/guest-reviews.jpg',
        alt: 'Samanvay Luxury Boutique Hotel guest reviews carousel',
        caption: 'Guest Testimonials & Reviews',
      },
      {
        src: '/projects/samanvay-udupi/dining-hero.jpg',
        alt: 'Samanvay Luxury Boutique Hotel vegetarian dining hall showcase',
        caption: 'Dining Experience & Amenities Showcase',
      },
    ],
  },
];
