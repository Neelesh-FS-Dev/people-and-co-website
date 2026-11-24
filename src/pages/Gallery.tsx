import { useMemo, useRef, useState } from 'react';
import { img, type MediaKey } from '../content';
import { usePageMeta } from '../lib/usePageMeta';

type Category = 'all' | 'space' | 'after' | 'food';

interface Item { key: MediaKey; category: Exclude<Category, 'all'>; caption: string; span: 'tall' | 'wide' | 'square' }

const items: Item[] = [
  { key: 'canopy', category: 'space', caption: 'Carved canopy and stained glass', span: 'wide' },
  { key: 'evening', category: 'after', caption: 'Lit pathway after dark', span: 'tall' },
  { key: 'daylight', category: 'space', caption: 'Daylit dining room', span: 'square' },
  { key: 'cocktailHand', category: 'food', caption: 'Cocktail, poured for the table', span: 'tall' },
  { key: 'lounge', category: 'space', caption: 'Sculptural lounge', span: 'wide' },
  { key: 'sushi', category: 'food', caption: 'Rolls on a shared board', span: 'square' },
  { key: 'cocktailPink', category: 'food', caption: 'Red serve with fruit garnish', span: 'tall' },
  { key: 'dumplings', category: 'food', caption: 'Small plates, served warm', span: 'square' },
];

const filters: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'space', label: 'The Space' },
  { id: 'after', label: 'After Dark' },
  { id: 'food', label: 'Food & Drink' },
];

export default function Gallery() {
  usePageMeta('Gallery', 'A curated gallery of People & Co: architecture, evenings, cocktails and food in Kalyani Nagar, Pune.');

  const [filter, setFilter] = useState<Category>('all');
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(
    () => items.map((item, index) => ({ ...item, index })).filter((i) => filter === 'all' || i.category === filter),
    [filter],
  );

  const current = open === null ? null : items[open];

  const show = (index: number) => {
    setOpen(index);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (delta: number) => {
    if (open === null) return;
    const next = (open + delta + items.length) % items.length;
    setOpen(next);
  };

  return (
    <main id="main">
      <section className="page-hero page-hero--short">
        <div className="container">
          <p className="eyebrow">Gallery</p>
          <h1 className="display display--hero">Evenings, in frames.</h1>
          <p className="lede">A curated selection from the venue. Full-size images open on demand.</p>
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

          <ul className="masonry">
            {visible.map((item) => {
              const media = img(item.key, '(min-width: 900px) 33vw, 50vw');
              return (
                <li key={item.key} className={`masonry__item masonry__item--${item.span}`}>
                  <button
                    type="button"
                    className="masonry__btn"
                    aria-label={`Open image: ${item.caption}`}
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      show(item.index);
                    }}
                  >
                    <img {...media} alt={media.alt} loading="lazy" />
                  </button>
                  <p className="masonry__caption">{item.caption}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.caption : 'Image viewer'}
        onClose={() => triggerRef.current?.focus()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        onClick={(e) => {
          // Clicking the backdrop (the dialog element itself) closes it.
          if (e.target === dialogRef.current) close();
        }}
      >
        {current && (
          <figure className="lightbox__figure">
            <img
              key={current.key}
              className="lightbox__img"
              {...img(current.key, '90vw')}
              alt={img(current.key).alt}
            />
            <figcaption>{current.caption}</figcaption>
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
