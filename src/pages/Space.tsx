import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { img } from '../content';
import { usePageMeta } from '../lib/usePageMeta';

const chapters = [
  {
    no: '01',
    title: 'The Arrival',
    body: 'Lit stone underfoot, carved branch railings either side and lanterns overhead. The route in is the first piece of architecture you notice.',
    image: img('evening', '100vw'),
  },
  {
    no: '02',
    title: 'The Atmosphere',
    body: 'Warm light, wood and plants do most of the work. Arched recesses and wall features frame each table without closing the room off.',
    image: img('daylight', '(min-width: 900px) 46vw, 92vw'),
  },
  {
    no: '03',
    title: 'The Company',
    body: 'Sculptural white branches and greenery make an open room for long dinners, celebrations and easy conversation.',
    image: img('lounge', '100vw'),
  },
];

export default function Space() {
  usePageMeta('The Space', 'The architecture of People & Co in Kalyani Nagar, Pune: carved wood, arches, lit pathways and warm interiors.');

  return (
    <main id="main">
      <section className="page-hero" aria-labelledby="space-title">
        <img className="page-hero__media" {...img('canopy', '100vw')} alt="" fetchPriority="high" />
        <div className="page-hero__shade" aria-hidden="true" />
        <div className="container page-hero__copy">
          <p className="eyebrow eyebrow--light">The Space</p>
          <h1 id="space-title" className="display display--hero">Walk through the architecture.</h1>
          <p className="hero__sub">Carved timber, organic arches and lit pathways, seen by day and by night.</p>
        </div>
      </section>

      {chapters.map((c, i) => (
        <section
          key={c.no}
          className={`chapter chapter--${i % 2 === 0 ? 'left' : 'right'}`}
          aria-labelledby={`chapter-${c.no}`}
        >
          <div className="container chapter__grid">
            <Reveal mask className="chapter__media">
              <div className={`arch-frame${i === 1 ? ' arch-frame--tall' : ''}`}>
                <img {...c.image} alt={c.image.alt} loading="lazy" />
              </div>
            </Reveal>
            <Reveal className="chapter__text">
              <p className="chapter__no" aria-hidden="true">{c.no}</p>
              <p className="eyebrow">Chapter {c.no}</p>
              <h2 id={`chapter-${c.no}`} className="display display--xl">{c.title}</h2>
              <p className="lede">{c.body}</p>
            </Reveal>
          </div>
        </section>
      ))}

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
    </main>
  );
}
