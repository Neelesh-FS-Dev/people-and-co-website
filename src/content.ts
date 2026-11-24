// Editable content and media registry. Only documented or directly visible facts appear here.

export const site = {
  name: 'People & Co',
  legalName: 'People and Co.',
  tagline: 'Crafted cocktails • Elevated bites • Unforgettable nights.',
  locality: 'Kalyani Nagar, Pune',
  phoneDisplay: '+91 95270 21339',
  phoneHref: 'tel:+919527021339',
  instagram: 'https://www.instagram.com/peopleandco__/',
  // Set to a verified booking endpoint to enable real submissions.
  // While null, the reservation form is a demonstration and sends nothing.
  reservationEndpoint: null as string | null,
};

export const nav = [
  { to: '/the-space', label: 'The Space' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reservations', label: 'Reservations' },
] as const;

export type MediaId =
  | 'canopy' | 'signboard' | 'grotto' | 'corridor' | 'bar' | 'niche' | 'lamp' | 'cave'
  | 'tray' | 'dumplings' | 'cocktailSushi' | 'cocktailHand' | 'sushi' | 'sushiBoard'
  | 'evening' | 'lounge' | 'yellowMoon' | 'facade' | 'chandelier';

interface MediaEntry {
  base: string;
  widths: number[];
  alt: string;
  /** Shows a guest or creator. Needs written permission before public use. */
  people?: boolean;
  /** Which gallery filter it belongs to. */
  group: 'space' | 'after' | 'food' | 'people';
}

const media: Record<MediaId, MediaEntry> = {
  canopy: { base: 'canopy', widths: [600, 1200, 1920], group: 'space',
    alt: 'Wooden branch canopy with a carved tree-of-life panel, stained glass above and hanging rattan lanterns' },
  signboard: { base: 'signboard', widths: [600, 1200, 1920], group: 'space',
    alt: 'Illuminated People and Co signboard above a dark timber doorway' },
  grotto: { base: 'grotto', widths: [600, 1200, 1920], group: 'space',
    alt: 'Carved stone grotto framed by bougainvillea, with a lit doorway and potted plants' },
  corridor: { base: 'corridor', widths: [600, 1200, 1920], group: 'space',
    alt: 'Long corridor under a sculpted branch ceiling with rattan lanterns and a lit stone floor' },
  bar: { base: 'bar', widths: [600, 1200, 1920], group: 'space',
    alt: 'Bar with bottles in carved wall niches and a warm lit counter' },
  niche: { base: 'niche-drink', widths: [600, 1200], group: 'food',
    alt: 'Two glasses on a wooden table in front of a lit wall niche with bottles' },
  lamp: { base: 'lamp', widths: [600, 1200], group: 'space',
    alt: 'Hanging glass lamps among trailing leaves, set against a warm plaster wall' },
  cave: { base: 'cave', widths: [600, 1200], group: 'space',
    alt: 'Sculpted cave-style dining room with pendant lanterns and warm light' },
  tray: { base: 'tray', widths: [600, 1200], group: 'food',
    alt: 'Plate of golden fried bites with pickled onion on a wooden board' },
  dumplings: { base: 'dumplings', widths: [600, 1200, 1920], group: 'food',
    alt: 'Steamed dumplings with herb garnish on a glazed stone-style plate' },
  cocktailSushi: { base: 'cocktail-sushi', widths: [600, 1200, 1920], group: 'food',
    alt: 'Red cocktail in a stemmed glass beside sushi rolls on a wooden board' },
  cocktailHand: { base: 'cocktail-hand', widths: [600, 1200, 1920], group: 'food',
    alt: 'Hand holding a pale cocktail glass with a mint sprig' },
  sushi: { base: 'sushi', widths: [600, 1200, 1920], group: 'food',
    alt: 'Sushi rolls with a glossy warm sauce on a wooden board' },
  sushiBoard: { base: 'sushi-board', widths: [600, 1200, 1920], group: 'food',
    alt: 'Sushi rolls with a warm glaze and a fresh garnish on a wooden board' },
  evening: { base: 'evening', widths: [600, 1200, 1920], group: 'after', people: true,
    alt: 'Evening pathway with a warm LED-lit stone floor, carved branch railings and lanterns overhead' },
  lounge: { base: 'lounge', widths: [600, 1200, 1920], group: 'people', people: true,
    alt: 'Lounge with sculptural branch-like columns, climbing greenery and a seated guest' },
  yellowMoon: { base: 'yellow-moon', widths: [600, 1200, 1920], group: 'people', people: true,
    alt: 'Guest in a yellow dress standing beside a lit moon-disc wall feature' },
  facade: { base: 'facade', widths: [720], group: 'space',
    alt: 'Arched timber-and-stone entrance facade with the People and Co sign and potted plants' },
  chandelier: { base: 'lounge-chandelier', widths: [720], group: 'after',
    alt: 'Lounge with a large branch-and-greenery ceiling and hanging chandelier' },
};

export interface Img {
  src: string;
  srcSet?: string;
  sizes: string;
  alt: string;
  width: number;
  height: number;
}

/** Image props for <img>: default size, responsive srcset, and intrinsic dimensions (prevents layout shift). */
export function img(id: MediaId, sizes = '100vw'): Img {
  const m = media[id];
  const pick = m.widths[Math.min(1, m.widths.length - 1)];
  const srcSet = m.widths.length > 1
    ? m.widths.map((w) => `/media/${m.base}-${w}.webp ${w}w`).join(', ')
    : undefined;
  // Portrait assets (all source photos and video stills are taller than wide).
  const ratio = 4 / 3;
  return {
    src: `/media/${m.base}-${pick}.webp`,
    srcSet,
    sizes,
    alt: m.alt,
    width: pick,
    height: Math.round(pick * ratio),
  };
}

export function isPeoplePhoto(id: MediaId): boolean {
  return !!media[id].people;
}

export function groupOf(id: MediaId): MediaEntry['group'] {
  return media[id].group;
}

export const galleryIds: MediaId[] = [
  'canopy', 'signboard', 'facade', 'grotto', 'corridor', 'lamp', 'cave', 'bar',
  'chandelier', 'lounge', 'evening', 'yellowMoon', 'niche', 'cocktailHand', 'cocktailSushi',
  'sushi', 'sushiBoard', 'dumplings', 'tray',
];

export const reel = {
  video: '/media/reel-daylight.mp4',
  poster: '/media/reel-daylight-poster.webp',
  alt: 'Looping view of the daylit dining room with sculpted ceilings and warm lanterns',
};
