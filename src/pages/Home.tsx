import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Intro, { INTRO_KEY } from '../components/Intro';
import Reveal from '../components/Reveal';
import { img, site } from '../content';
import { getSession } from '../lib/storage';
import { usePageMeta } from '../lib/usePageMeta';

type Mood = 'golden' | 'after';

const moods: Record<Mood, { label: string; title: string; body: string; image: ReturnType<typeof img> }> = {
  golden: {
    label: 'Golden Hour',
    title: 'Daylight through the canopy.',
    body: 'Warm timber, botanical light and unhurried afternoons. The room is calm, open and easy to settle into.',
    image: img('canopy', '(min-width: 900px) 55vw, 100vw'),
  },
  after: {
    label: 'After Dark',
    title: 'Lanterns, low light, long conversations.',
    body: 'The lit pathways and warm lanterns take over. The space becomes intimate, social and quietly celebratory.',
    image: img('evening', '(min-width: 900px) 55vw, 100vw'),
  },
};

export default function Home() {
  usePageMeta('Kalyani Nagar, Pune', site.tagline);

  const [introDone, setIntroDone] = useState(() => getSession(INTRO_KEY) === '1');
  const [mood, setMood] = useState<Mood>('golden');
  const onIntroDone = useCallback(() => setIntroDone(true), []);
  const m = moods[mood];

  return (
    <main id="main">
      {!introDone && <Intro onDone={onIntroDone} />}

      {/* 01 Hero */}
      <section className={`hero${introDone ? ' is-ready' : ''}`} aria-labelledby="hero-title">
        <img className="hero__media" {...img('canopy', '100vw')} alt="" fetchPriority="high" />
        <div className="hero__shade" aria-hidden="true" />
        <div className="container hero__copy">
          <p className="eyebrow eyebrow--light">Kalyani Nagar, Pune</p>
          <h1 id="hero-title" className="display display--hero">
            Good company.
            <span>Great cocktails.</span>
            <span>Better nights.</span>
          </h1>
          <p className="hero__sub">{site.tagline}</p>
          <div className="cta-row">
            <Link to="/reservations" className="btn btn--primary">Reserve a Table</Link>
            <Link to="/the-space" className="btn btn--ghost">Explore the Space</Link>
          </div>
        </div>
        <a className="scroll-cue" href="#story" aria-label="Scroll to the introduction">
          <span aria-hidden="true" />
        </a>
      </section>

      {/* 02 Brand introduction */}
      <section id="story" className="section section--ivory">
        <div className="container split">
          <Reveal className="split__text">
            <p className="eyebrow">The house</p>
            <h2 className="display display--xl">Some places are made for good company.</h2>
            <p className="lede">
              Carved wood, arched recesses and warm light set the stage. Crafted cocktails, elevated
              food and social evenings do the rest.
            </p>
            <Link to="/the-space" className="text-link">Walk through the space</Link>
          </Reveal>
          <Reveal mask className="split__media split__media--offset">
            <div className="arch-frame arch-frame--tall">
              <img {...img('daylight', '(min-width: 900px) 40vw, 90vw')} alt="" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03 Day to night */}
      <section className={`section mood mood--${mood}`} aria-labelledby="mood-title" data-mood={mood}>
        <div className="container">
          <Reveal>
            <p className="eyebrow">Day and night</p>
            <h2 id="mood-title" className="display display--xl">
              Different hours.
              <span className="display__italic">Different moods.</span>
              Same good company.
            </h2>
          </Reveal>
          <div className="mood__controls" role="group" aria-label="Choose a mood">
            {(Object.keys(moods) as Mood[]).map((key) => (
              <button
                key={key}
                type="button"
                className="mood__button"
                aria-pressed={mood === key}
                onClick={() => setMood(key)}
              >
                {moods[key].label}
              </button>
            ))}
          </div>
          <div className="mood__body">
            <div className="arch-frame mood__frame">
              <img key={mood} className="mood__image" {...m.image} alt={m.image.alt} loading="lazy" />
            </div>
            <div className="mood__copy" aria-live="polite">
              <h3 className="display display--md">{m.title}</h3>
              <p>{m.body}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 04 Cocktails */}
      <section className="section section--espresso" aria-labelledby="cocktail-title">
        <div className="container">
          <Reveal>
            <p className="eyebrow eyebrow--gold">Cocktails</p>
            <h2 id="cocktail-title" className="display display--xl">Something worth raising a glass to.</h2>
          </Reveal>
          <div className="pair">
            <Reveal mask className="pair__item pair__item--tall">
              <img {...img('cocktailHand', '(min-width: 900px) 45vw, 90vw')} alt={img('cocktailHand').alt} loading="lazy" />
            </Reveal>
            <Reveal className="pair__item pair__item--text">
              <p className="lede lede--light">
                Crafted cocktails, served at the bar and at the table. Ask our team what is pouring tonight.
              </p>
              <div className="cta-row">
                <Link to="/menu" className="btn btn--primary">See the menu</Link>
                <Link to="/reservations" className="btn btn--ghost">Enquire</Link>
              </div>
            </Reveal>
            <Reveal mask className="pair__item pair__item--small">
              <img {...img('cocktailPink', '(min-width: 900px) 30vw, 70vw')} alt={img('cocktailPink').alt} loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 Food */}
      <section className="section section--ivory" aria-labelledby="food-title">
        <div className="container">
          <div className="bites">
            <Reveal className="bites__head">
              <p className="eyebrow">Elevated bites</p>
              <h2 id="food-title" className="display display--xl">Good food. Better together.</h2>
              <p className="lede">Plates made for sharing, set down in the middle of the table.</p>
              <div className="cta-row">
                <Link to="/menu" className="btn btn--primary">View Menu</Link>
              </div>
            </Reveal>
            <Reveal mask className="bites__a">
              <img {...img('sushi', '(min-width: 900px) 40vw, 90vw')} alt={img('sushi').alt} loading="lazy" />
            </Reveal>
            <Reveal mask className="bites__b">
              <img {...img('dumplings', '(min-width: 900px) 30vw, 70vw')} alt={img('dumplings').alt} loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 Reservation */}
      <section className="section section--dark-deep reserve" aria-labelledby="reserve-title">
        <img className="reserve__media" {...img('lounge', '100vw')} alt="" loading="lazy" />
        <div className="reserve__shade" aria-hidden="true" />
        <div className="container reserve__copy">
          <Reveal>
            <p className="eyebrow eyebrow--gold">Reservations</p>
            <h2 id="reserve-title" className="display display--xl">Your evening starts here.</h2>
            <p className="lede lede--light">Make plans. Bring your people. Leave the rest to the evening.</p>
            <div className="cta-row">
              <Link to="/reservations" className="btn btn--primary">Reserve Your Table</Link>
              <a href={site.phoneHref} className="btn btn--ghost">Call Us · {site.phoneDisplay}</a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
