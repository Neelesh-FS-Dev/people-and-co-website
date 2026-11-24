// Editable content and media references. Only documented business facts appear here.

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

export type MediaKey =
  | 'canopy' | 'daylight' | 'evening' | 'lounge'
  | 'cocktailPink' | 'cocktailHand' | 'sushi' | 'dumplings';

interface MediaEntry { base: string; widths: number[]; alt: string }

const media: Record<MediaKey, MediaEntry> = {
  canopy: {
    base: 'canopy-tree-of-life', widths: [600, 1200, 1920],
    alt: 'Wooden branch canopy with a carved tree-of-life panel, stained glass above and hanging rattan lanterns',
  },
  daylight: {
    base: 'daylight-interior', widths: [720],
    alt: 'Daylit dining room with sculpted white ceilings, pendant lanterns and branch-patterned walls',
  },
  evening: {
    base: 'evening-pathway', widths: [600, 1200, 1920],
    alt: 'Evening pathway with a warm LED-lit stone floor, carved branch railings and lanterns overhead',
  },
  lounge: {
    base: 'branch-lounge', widths: [600, 1200, 1920],
    alt: 'Lounge with sculptural white branch-like columns, climbing greenery and a seated guest',
  },
  cocktailPink: {
    base: 'cocktail-pink', widths: [600, 1200, 1920],
    alt: 'Red cocktail in a stemmed glass with a fruit garnish, beside sushi on a wooden board',
  },
  cocktailHand: {
    base: 'cocktail-hand', widths: [600, 1200, 1920],
    alt: 'Hand holding a pale cocktail glass with a mint sprig',
  },
  sushi: {
    base: 'sushi-glazed', widths: [600, 1200, 1920],
    alt: 'Sushi rolls with a glossy warm sauce on a wooden board',
  },
  dumplings: {
    base: 'dumplings-plate', widths: [600, 1200, 1920],
    alt: 'Steamed dumplings with herb garnish on a glazed stone-style plate',
  },
};

/** Image props for <img>: a mid-size default plus a responsive srcset. */
export function img(key: MediaKey, sizes = '100vw') {
  const m = media[key];
  const dflt = m.widths[Math.min(1, m.widths.length - 1)];
  return {
    src: `/media/${m.base}-${dflt}.webp`,
    srcSet: m.widths.map((w) => `/media/${m.base}-${w}.webp ${w}w`).join(', '),
    sizes,
    alt: m.alt,
  };
}
