import { useMemo, useRef, useState } from 'react';
import { galleryIds, groupOf, img, isPeoplePhoto, type MediaId } from '../content';
import { usePageMeta } from '../lib/usePageMeta';

type Filter = 'all' | 'space' | 'after' | 'food' | 'people';

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'space', label: 'The Space' },
  { id: 'after', label: 'After Dark' },
  { id: 'food', label: 'Food & Drink' },
  { id: 'people', label: 'People' },
];

const captions: Partial<Record<MediaId, string>> = {
  canopy: 'Carved canopy and stained glass',
  signboard: 'Signboard above the doorway',
  facade: 'Arched entrance facade',
  grotto: 'Stone grotto in bougainvillea',
  corridor: 'Branch ceiling over the route',
  lamp: 'Glass lamps among leaves',
  cave: 'Lantern-lit cave dining room',
  bar: 'Bar niches with bottles',
  chandelier: 'Lounge ceiling and lanterns',
  lounge: 'Sculptural lounge',
  evening: 'Lit pathway after dark',
  yellowMoon: 'Moon-disc wall and a guest',
  niche: 'Two glasses in a lit niche',
  cocktailHand: 'Cocktail, poured for the table',
  cocktailSushi: 'Red serve beside the rolls',
  sushi: 'Rolls with a warm glaze',
  sushiBoard: 'Rolls on a wooden board',
  dumplings: 'Steamed, herbed, served warm',
  tray: 'Golden bites with pickled onion',
};

export default function Gallery() {
  usePageMeta('Gallery', 'A curated gallery of People & Co: architecture, evenings, cocktails and food in Kalyani Nagar, Pune.');

  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(
    () => galleryIds.map((id, index) => ({ id, index }))
      .filter(({ id }) => filter === 'all' || (filter === 'people' ? isPeoplePhoto(id) : groupOf(id) === filter)),
    [filter],
  );

  const current = open === null ? null : galleryIds[open];

  const show = (index: number) => {
    setOpen(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (delta: number) => {
    if (open === null) return;
    setOpen((open + delta + galleryIds.length) % galleryIds.length);
  };

  return (
    <main id="main">
      <section className="page-intro">
        <div className="container">
          <p className="eyebrow">Gallery</p>
          <h1 className="display display--hero">Evenings, in frames.</h1>
          <p className="lede">A curated selection from the venue. Select any image to view it full size.</p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter gallery">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className="filters__btn"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <ul className="masonry" aria-live="polite">
            {visible.map(({ id, index }, n) => {
              const media = img(id, '(min-width: 960px) 33vw, 50vw');
              const caption = captions[id] ?? media.alt;
              return (
                <li key={`${id}-${n}`} className={`masonry__item masonry__item--${(index % 3 === 0) ? 'tall' : index % 3 === 1 ? 'square' : 'wide'}`}>
                  <button
                    type="button"
                    className="masonry__btn"
                    aria-label={`Open image: ${caption}`}
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      show(index);
                    }}
                  >
                    <img {...media} alt={media.alt} loading="lazy" />
                  </button>
                  <p className="masonry__caption">
                    {caption}
                    {isPeoplePhoto(id) && <span className="masonry__flag"> · guest, permission pending</span>}
                  </p>
                </li>
              );
            })}
          </ul>
          {visible.length === 0 && <p className="lede">No images in this group yet.</p>}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? (captions[current] ?? 'Image viewer') : 'Image viewer'}
        onClose={() => triggerRef.current?.focus()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {current && (
          <figure className="lightbox__figure">
            <img className="lightbox__img" {...img(current, '90vw')} alt={img(current).alt} />
            <figcaption>{captions[current] ?? img(current).alt}</figcaption>
          </figure>
        )}
        <div className="lightbox__controls">
          <button type="button" className="btn btn--ghost btn--small" onClick={() => step(-1)}>Previous</button>
          <button type="button" className="btn btn--ghost btn--small" onClick={close}>Close</button>
          <button type="button" className="btn btn--ghost btn--small" onClick={() => step(1)}>Next</button>
        </div>
      </dialog>
    </main>
  );
}
