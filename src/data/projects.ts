export type ProjectCategory =
  | 'Business'
  | 'E-Commerce'
  | 'Healthcare'
  | 'Hospitality'
  | 'Education';

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  imageSrc: string;
}

const CATEGORY_MAP: Record<string, ProjectCategory> = {
  'Aegle Sriphal': 'E-Commerce',
  'Apex Grip': 'E-Commerce',
  Aurelia: 'Business',
  Bigmind: 'Business',
  'Blue Marlin Dive': 'Hospitality',
  Comer: 'Business',
  'Coras Hospital': 'Healthcare',
  'Cybercrime Lawyer': 'Business',
  'Dr Dhaniram Baruah': 'Healthcare',
  'Dr Jepuleen Baruah': 'Healthcare',
  'Dr Simranjeet Singh': 'Healthcare',
  'Earth Team': 'Business',
  'Hotel Tree Fern': 'Hospitality',
  'House of Locals': 'E-Commerce',
  Huda: 'Business',
  'Infinityy Media': 'Business',
  'Infinityy Studios': 'Business',
  Kaadu: 'E-Commerce',
  Khateera: 'E-Commerce',
  'KL Equipments': 'Business',
  'Lifestyle Fitness': 'Education',
  Manxho: 'E-Commerce',
  Nicolini: 'Business',
  Nucleomed: 'Healthcare',
  Nutrifarm: 'E-Commerce',
  'Parismita Singh': 'Business',
  Pravodhana: 'Education',
  'Precise Solutions': 'Business',
  'Rainbow Kids Pre School': 'Education',
  'RD Elettronica': 'Business',
  'Relax Mattress': 'E-Commerce',
  Ridexhange: 'Business',
  'Roy Architects': 'Business',
  Saimika: 'E-Commerce',
  Samrang: 'E-Commerce',
  'Shan Exim': 'Business',
  Shopwato: 'E-Commerce',
  'Skylark Sportz': 'E-Commerce',
  'Smile Well': 'Healthcare',
  'STC Pharmaceuticals': 'Healthcare',
  'Summary Desk': 'Business',
  Taraah: 'E-Commerce',
  'The Megaspark': 'Business',
  'Titan Club': 'Business',
  'Titan Manufacturing': 'Business',
  'Unbolt Academy': 'Education',
  'Web Basics': 'Business',
  'White Winged Journeys': 'Hospitality',
};

const FEATURED_ORDER = [
  'Roy Architects',
  'Comer',
  'Coras Hospital',
  'Aurelia',
  'Apex Grip',
  'Summary Desk',
];

const FEATURED_TITLES = new Set(FEATURED_ORDER);

// Source captures capped at 2560px height (< 600px wide) placed later in pagination
const NARROW_TITLES = new Set([
  'Aegle Sriphal',
  'Blue Marlin Dive',
  'Earth Team',
  'Hotel Tree Fern',
  'House of Locals',
  'Huda',
  'Khateera',
]);

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const ALL_PROJECTS: ProjectItem[] = Object.entries(CATEGORY_MAP)
  .map(([title, category]) => ({
    slug: toSlug(title),
    title,
    category,
    featured: FEATURED_TITLES.has(title),
    imageSrc: `/projects/${encodeURIComponent(`${title}.webp`)}`,
  }))
  .sort((a, b) => {
    const aNarrow = NARROW_TITLES.has(a.title) ? 1 : 0;
    const bNarrow = NARROW_TITLES.has(b.title) ? 1 : 0;
    if (aNarrow !== bNarrow) return aNarrow - bNarrow;
    return a.title.localeCompare(b.title);
  });

export const FEATURED_PROJECTS: ProjectItem[] = ALL_PROJECTS.filter((p) => p.featured).sort(
  (a, b) => FEATURED_ORDER.indexOf(a.title) - FEATURED_ORDER.indexOf(b.title)
);

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Business',
  'E-Commerce',
  'Healthcare',
  'Hospitality',
  'Education',
];
