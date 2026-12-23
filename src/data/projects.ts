// The six projects. Copy is hers (from the Figma file); colours come from each project's own palette.
export interface Project {
  slug: string;
  name: string;
  /** Name as it appears highlighted at the start of the description. */
  mark: string;
  category: 'Industrial Design' | 'UX Design';
  description: string;
  /** Case study URL; projects without one get a locked "coming soon" teaser. */
  href?: string;
  /** Accent used by the cursor, page wipe and highlights. */
  accent: string;
  /** Color stops for the moving glow behind the home project artwork. */
  glow: string;
  /** Page tone the home backdrop tweens to while this project is in view, plus readable ink on it. */
  tone: { bg: string; ink: string; muted: string };
  cover: { src: string; alt: string };
  hero?: { src: string; alt: string };
  band: { src: string; alt: string; bg: string; marker: string; dark: boolean };
  /** Award line shown with the project on the home and work pages. */
  award?: string;
  /** Full process book, linked at the end of the case study. */
  processBook?: { href: string; host: string };
  /** Case study meta strip. Empty fields are hidden. */
  meta: { role?: string; year?: string; team?: string; award?: string; type: string; tools?: string[]; scope: string[] };
}

export const projects: Project[] = [
  {
    slug: 'prisma',
    name: 'Prisma',
    mark: 'PRISMA',
    category: 'Industrial Design',
    description:
      'is a portable, multifunctional speaker designed for fitness and dance instructors, combining powerful sound, customizable RGB lighting, and hands-free voice amplification.',
    href: '/prisma',
    accent: '#dd1886',
    glow: '#dd1886, #7d4c9e, #3e82c4, #2ee6c9, #d5ee74, #dd1886',
    tone: { bg: '#0b0b10', ink: '#f4f1ea', muted: 'rgba(244,241,234,0.7)' },
    cover: { src: 'home/prisma.jpg', alt: 'Two Prisma speakers with glowing RGB light edges on a black background' },
    hero: { src: 'prisma/hero.jpg', alt: 'Two Prisma speakers with RGB-lit edges in front of large glowing PRISMA lettering' },
    band: { src: 'work/prisma.jpg', alt: 'Two Prisma speakers with glowing RGB light edges', bg: '#000', marker: '#fce5d6', dark: true },
    processBook: { href: 'https://new.express.adobe.com/publishedV2/urn:aaid:sc:VA6C2:b850d712-36a8-5a57-8f26-26bfe6549c2d?promoid=Y69SGM5H&sdid=C4SZ2FYJ&mv=other', host: 'Adobe Express' },
    meta: {
      type: 'Industrial Design + UI/UX',
      scope: ['User Research', 'Ideation', 'Branding', 'CAD', 'Prototyping', 'Packaging', 'UX Flows', 'App UI Design'],
    },
  },
  {
    slug: 'playchair',
    name: 'Playchair',
    mark: 'PLAYCHAIR',
    category: 'Industrial Design',
    description:
      'is a lightweight, playful wheelchair for children aged 4\u2060–\u20606. It sits low to the ground, where play happens, and feels like a favorite toy instead of a medical device.',
    href: '/playchair',
    accent: '#1f7f80',
    glow: '#78b4b4, #e9a23b, #e0567f, #8a5fb5, #1f9e8a, #78b4b4',
    tone: { bg: '#78b4b4', ink: '#0f2324', muted: '#12292a' },
    cover: { src: 'playchair/hero.jpg', alt: 'Teal and marigold Playchair on a round rug in a sunlit playroom, surrounded by wooden blocks and a red toy truck' },
    hero: { src: 'playchair/hero.jpg', alt: 'Teal and marigold Playchair on a round rug in a sunlit playroom, surrounded by wooden blocks and a red toy truck' },
    band: { src: 'playchair/render-side.jpg', alt: 'Side view of the Playchair: a teal seat nested in a marigold base on small wheels', bg: '#78b4b4', marker: '#e9a23b', dark: false },
    award: 'Gold Winner · IDA Design Awards 2026',
    meta: {
      type: 'Industrial Design',
      award: 'Gold, IDA Design Awards 2026',
      team: 'Iris Murphy, Serena Carlson, Khadija Sardar',
      scope: ['Immersion Research', 'Ideation', 'Clay Modeling', 'Ergonomics', 'Rendering', 'Branding', 'Website', 'Promotional Video'],
    },
  },
  {
    slug: 'tiffin',
    name: 'Tiffin',
    mark: 'TIFFIN',
    category: 'Industrial Design',
    description:
      'is a modern commuter food carrier inspired by Lahore’s rich food culture, celebrating the tradition of sharing homemade meals, eating together, and connecting with others through food.',
    href: '/tiffin',
    accent: '#e96b4d',
    glow: '#e96b4d, #d8ac71, #ad4f38, #f2a98c, #e96b4d',
    // Light text on a deep coral: dark text can't reach 4.5:1 on mid-tone coral.
    tone: { bg: '#ad4f38', ink: '#fff8f3', muted: '#fff8f3' },
    cover: { src: 'home/tiffin.jpg', alt: 'Coral Tiffin lunchbox open to show rice and four steel containers' },
    hero: { src: 'tiffin/hero.jpg', alt: 'Coral SAATH tiffin lunchbox open with rice and four containers, beside the SAATH and tiffin logos' },
    band: { src: 'work/tiffin.jpg', alt: 'Coral Tiffin lunchbox with its lid lifted', bg: '#fafbfd', marker: '#9c4747', dark: false },
    processBook: { href: 'https://canva.link/5x4070ssz49ffae', host: 'Canva' },
    meta: {
      type: 'Industrial Design',
      scope: ['Regional Research', 'Moodboard', 'Ideation', 'Branding', 'CAD', 'Manufacturing', 'Packaging', 'Merchandising'],
    },
  },
  {
    slug: 'pennie',
    name: 'Pennie',
    mark: 'Pennie',
    category: 'UX Design',
    description:
      'is a smart, user-friendly app designed to make budgeting, saving, and tracking expenses easier; especially for people juggling careers, family, and unpredictable incomes.',
    href: '/pennie',
    accent: '#d5ee74',
    glow: '#b94fe0, #d5ee74, #848a4c, #7839ad, #b94fe0',
    tone: { bg: '#232323', ink: '#f4f4f0', muted: 'rgba(244,244,240,0.72)' },
    cover: { src: 'home/pennie.jpg', alt: 'Two phones showing the Pennie budgeting app home screen' },
    hero: { src: 'pennie/hero.jpg', alt: 'Two phones showing the Pennie app home screen with wallet balance and spending chart' },
    band: { src: 'work/pennie.jpg', alt: 'Two phones showing the Pennie budgeting app', bg: '#2c2c2c', marker: '#d5ee74', dark: true },
    meta: {
      type: 'UX Design',
      scope: ['Competitive Analysis', 'User Flow', 'Branding', 'UI Kit', 'Low & High Fidelity Prototypes', 'Usability Studies'],
    },
  },
  {
    slug: 'skillender',
    name: 'SkilLender',
    mark: 'SkilLender',
    category: 'UX Design',
    description:
      'is a skill-sharing platform connecting artisans, educators and learners in Pakistan through free hands-on workshops. Students sell what they make to help fund the next class.',
    href: '/skillender',
    accent: '#0b966c',
    glow: '#0b966c, #ff7c4b, #fbba4e, #313484, #b2c3f7, #0b966c',
    tone: { bg: '#f7f4f1', ink: '#313484', muted: '#686774' },
    cover: { src: 'home/skillender-website-mockup.png', alt: 'SkilLender website displayed on a desktop monitor beside product, workshop and community pages' },
    hero: { src: 'home/skillender-website-mockup.png', alt: 'SkilLender website mockup showing its homepage, workshops, products and community' },
    band: { src: 'work/skillender.jpg', alt: 'SkilLender website pages', bg: '#cbf3ed', marker: '#14ad7d', dark: false },
    processBook: { href: 'https://canva.link/it71ffa9mhv5oy6', host: 'Canva' },
    meta: {
      type: 'UX Design & Branding',
      scope: ['Context Research', 'Benchmarking', 'Stakeholder Map', 'System Design', 'Branding', 'UI Kit', 'Low & High Fidelity Prototypes', 'Website', 'Brochure', 'Promotional Video'],
    },
  },
  {
    slug: 'gosafe',
    name: 'GoSafe',
    mark: 'GoSafe',
    category: 'UX Design',
    description:
      'is a nighttime safety and transportation app that helps Iowa State students plan their way home and feel confident on the journey, especially when they travel alone or don’t have a car.',
    href: '/gosafe',
    accent: '#3ba776',
    glow: '#3ba776, #3b82f6, #60a5fa, #f59e0b, #ef4444, #3ba776',
    tone: { bg: '#0b1220', ink: '#f8fafc', muted: '#cbd5e1' },
    cover: { src: 'home/gosafe-render.jpg', alt: 'GoSafe home screen on a phone, surrounded by floating screens for choosing a route, emergency contacts, safety setup, live journey, safety check-in and trip review' },
    hero: { src: 'gosafe/mockup-hero.jpg', alt: 'GoSafe phone mockups for planning a route and checking in safely at night' },
    band: { src: 'gosafe/mockup-showcase.jpg', alt: 'GoSafe phone mockups across trip planning, emergency contacts and safety check-in', bg: '#0b1220', marker: '#3ba776', dark: true },
    processBook: { href: 'https://www.figma.com/deck/yWrZQQFE06HHsScaIEXwBf', host: 'Figma' },
    meta: {
      type: 'UX Design',
      scope: ['User Interviews', 'Persona', 'Empathy Map', 'Journey Map', 'Behavior Design', 'User Flow', 'Branding', 'Low & High Fidelity Prototypes', 'Usability Studies'],
    },
  },
];

export const caseStudies = projects.filter((p) => p.href);

/** Accent for a route, used by the page-transition wipe. */
export function accentFor(pathname: string): string {
  const p = projects.find((x) => x.href && pathname.replace(/\/$/, '') === x.href);
  return p ? p.accent : '#141414';
}

export function nextProject(slug: string): Project {
  const i = caseStudies.findIndex((p) => p.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
