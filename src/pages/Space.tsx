import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { img, type MediaId } from '../content';
import { usePageMeta } from '../lib/usePageMeta';

interface Chapter {
  no: string;
  title: string;
  body: string;
  ids: MediaId[];
  caption: string;
}

const chapters: Chapter[] = [
  {
    no: '01',
    title: 'The Arrival',
    body: 'The entrance is an arch of timber and stone with the name set above it. Inside, the route is lit low and the ceiling starts to take shape overhead.',
    ids: ['facade', 'signboard'],
    caption: 'Entrance arch and signboard',
  },
  {
    no: '02',
    title: 'The Atmosphere',
    body: 'Warm light, wood and plants do most of the work. Carved branches run across the ceiling, lanterns hang at different heights, and every recess holds something to look at.',
    ids: ['corridor', 'grotto', 'lamp'],
    caption: 'Branch ceiling and lantern corridor',
  },
  {
    no: '03',
    title: 'The Company',
    body: 'Open lounges, a bar with its bottles set into the wall, and a dining room that suits long dinners, celebrations and easy conversation.',
    ids: ['bar', 'cave', 'chandelier'],
    caption: 'Bar niches and the lounge ceiling',
  },
];

export default function Space() {
  usePageMeta('The Space', 'The architecture of People & Co in Kalyani Nagar, Pune: carved timber, arches, lit pathways and warm interiors.');

  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  // Track which chapter is in the middle of the viewport to drive the sticky stage.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const stageId = chapters[active].ids[0];

  return (
    <>
      <section className="page-hero" aria-labelledby="space-title">
        <img className="page-hero__media" {...img('canopy', '100vw')} alt="" fetchPriority="high" />
        <div className="page-hero__shade" aria-hidden="true" />
        <div className="container page-hero__copy">
          <p className="eyebrow eyebrow--light">The Space</p>
          <h1 id="space-title" className="display display--hero">Walk through the architecture.</h1>
          <p className="hero__sub">Carved timber, organic arches and lit pathways, from the entrance to the last table.</p>
        </div>
      </section>

      <section className="section section--ivory walk" aria-label="Chapters">
        <div className="container walk__grid">
          <div className="walk__stage" aria-hidden="true">
            <div className="arch-frame arch-frame--stage">
              <img key={stageId} className="walk__image" {...img(stageId, '(min-width: 960px) 44vw, 0vw')} alt="" />
            </div>
            <p className="walk__caption">{chapters[active].caption}</p>
          </div>

          <div className="walk__chapters">
            {chapters.map((c, i) => (
              <section
                key={c.no}
                className="chapter"
                data-index={i}
                ref={(el) => { refs.current[i] = el; }}
                aria-labelledby={`chapter-${c.no}`}
              >
                <Reveal>
                  <p className="chapter__no" aria-hidden="true">{c.no}</p>
                  <p className="eyebrow">Chapter {c.no}</p>
                  <h2 id={`chapter-${c.no}`} className="display display--xl">{c.title}</h2>
                  <p className="lede">{c.body}</p>
                </Reveal>
                <div className="chapter__inline">
                  {c.ids.map((id) => (
                    <figure key={id} className="media">
                      <div className="arch-frame arch-frame--inline">
                        <img {...img(id, '92vw')} loading="lazy" />
                      </div>
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--espresso">
        <div className="container cta-band">
          <Reveal>
            <h2 className="display display--lg">See it for yourself.</h2>
            <div className="cta-row">
              <Link to="/reservations" className="btn btn--primary">Reserve a Table</Link>
              <Link to="/gallery" className="btn btn--ghost">Open the gallery</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
