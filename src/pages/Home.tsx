import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Intro, { INTRO_KEY } from '../components/Intro';
import ReelCard from '../components/ReelCard';
import Reveal from '../components/Reveal';
import { img, site, type MediaId } from '../content';
import { getSession } from '../lib/storage';
import { usePageMeta } from '../lib/usePageMeta';

type Mood = 'golden' | 'after';

const moods: Record<Mood, { label: string; title: string; body: string; id: MediaId }> = {
  golden: {
    label: 'Golden Hour',
    title: 'Daylight through the canopy.',
    body: 'Warm timber, botanical light and unhurried afternoons. The room is calm, open and easy to settle into.',
    id: 'canopy',
  },
  after: {
    label: 'After Dark',
    title: 'Lanterns, low light, long conversations.',
    body: 'The lit pathways and warm lanterns take over. The space becomes intimate, social and quietly celebratory.',
    id: 'evening',
  },
};

const arrivalStrip: { id: MediaId; caption: string }[] = [
  { id: 'grotto', caption: 'Stone grotto, framed in bougainvillea' },
  { id: 'corridor', caption: 'Branch ceiling over the main route' },
  { id: 'lamp', caption: 'Glass lamps among trailing leaves' },
  { id: 'cave', caption: 'Lantern-lit cave dining room' },
];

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
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--light">Kalyani Nagar, Pune</p>
            <h1 id="hero-title" className="display display--hero">
              Good company.
              <span>Great cocktails.</span>
              <span className="display__italic">Better nights.</span>
            </h1>
            <p className="hero__sub">{site.tagline}</p>
            <div className="cta-row">
              <Link to="/reservations" className="btn btn--primary">Reserve a Table</Link>
              <Link to="/the-space" className="btn btn--ghost">Explore the Space</Link>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#arrive" aria-label="Scroll to the arrival">
          <span aria-hidden="true" />
        </a>
      </section>

      {/* 02 Arrival */}
      <section id="arrive" className="section section--ivory" aria-labelledby="arrive-title">
        <div className="container">
          <div className="grid arrive">
            <Reveal className="arrive__head">
              <p className="eyebrow">Arrival</p>
              <h2 id="arrive-title" className="display display--xl">Step in from the street.</h2>
              <p className="lede">
                The arched entrance opens onto carved timber, stone and warm light. The room starts before you sit down.
              </p>
            </Reveal>
            <Reveal mask className="arrive__arch">
              <div className="arch-frame arch-frame--entry">
                <img {...img('facade', '(min-width: 960px) 40vw, 90vw')} loading="lazy" />
              </div>
            </Reveal>
          </div>

          <ul className="strip" aria-label="Views of the interior">
            {arrivalStrip.map((item) => (
              <li key={item.id} className="strip__item">
                <Reveal mask>
                  <figure className="media">
                    <div className="arch-frame arch-frame--strip">
                      <img {...img(item.id, '(min-width: 960px) 25vw, 72vw')} loading="lazy" />
                    </div>
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 Brand story */}
      <section className="section section--sand" aria-labelledby="story-title">
        <div className="container grid story">
          <Reveal className="story__text">
            <p className="eyebrow">The house</p>
            <h2 id="story-title" className="display display--xl">Some places are made for good company.</h2>
            <p className="lede">
              Carved wood, arched recesses and warm light set the stage. Crafted cocktails, elevated food and
              social evenings do the rest.
            </p>
            <Link to="/the-space" className="text-link">Walk through the space</Link>
          </Reveal>
          <Reveal mask className="story__media">
            <figure className="media media--tall">
              <div className="arch-frame arch-frame--tall">
                <img {...img('corridor', '(min-width: 960px) 45vw, 90vw')} loading="lazy" />
              </div>
              <figcaption>The main corridor, after the lanterns come on</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 04 Day and night */}
      <section className={`section mood mood--${mood}`} aria-labelledby="mood-title">
        <div className="container">
          <div className="grid mood__head">
            <Reveal className="mood__title">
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
          </div>
          <div className="grid mood__body">
            <figure className="media mood__media">
              <div className="arch-frame arch-frame--wide">
                <img key={mood} className="mood__image" {...img(m.id, '(min-width: 960px) 60vw, 100vw')} alt={img(m.id).alt} loading="lazy" />
              </div>
            </figure>
            <div className="mood__copy" aria-live="polite">
              <h3 className="display display--md">{m.title}</h3>
              <p>{m.body}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Moments: reel + still */}
      <section className="section section--espresso" aria-labelledby="moments-title">
        <div className="container grid moments">
          <Reveal className="moments__reel">
            <ReelCard />
          </Reveal>
          <Reveal className="moments__text">
            <p className="eyebrow eyebrow--gold">Moments</p>
            <h2 id="moments-title" className="display display--lg">A slow look at the room.</h2>
            <p className="lede lede--light">
              A few seconds of the daylit dining room, looping without sound.
            </p>
            <div className="cta-row">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                See more on Instagram
              </a>
            </div>
          </Reveal>
          <Reveal mask className="moments__still">
            <figure className="media">
              <div className="arch-frame arch-frame--tall">
                <img {...img('chandelier', '(min-width: 960px) 26vw, 70vw')} loading="lazy" />
              </div>
              <figcaption>Lounge ceiling and lanterns</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 06 Cocktails */}
      <section className="section section--espresso-2" aria-labelledby="cocktail-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow eyebrow--gold">Cocktails</p>
            <h2 id="cocktail-title" className="display display--xl">Something worth raising a glass to.</h2>
          </Reveal>
          <div className="grid collage">
            <Reveal mask className="collage__a">
              <figure className="media">
                <div className="frame frame--portrait">
                  <img {...img('cocktailHand', '(min-width: 960px) 40vw, 92vw')} loading="lazy" />
                </div>
                <figcaption>Poured for the table</figcaption>
              </figure>
            </Reveal>
            <Reveal className="collage__text">
              <p className="lede lede--light">
                Served at the bar and at the table. Ask our team what is pouring tonight.
              </p>
              <div className="cta-row">
                <Link to="/menu" className="btn btn--primary">See the menu</Link>
                <Link to="/reservations" className="btn btn--ghost">Enquire</Link>
              </div>
            </Reveal>
            <Reveal mask className="collage__b">
              <figure className="media">
                <div className="frame frame--landscape">
                  <img {...img('niche', '(min-width: 960px) 30vw, 70vw')} loading="lazy" />
                </div>
                <figcaption>Two glasses, a lit niche and the bar behind</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 Food */}
      <section className="section section--ivory" aria-labelledby="food-title">
        <div className="container">
          <div className="grid bites">
            <Reveal className="bites__head">
              <p className="eyebrow">Elevated bites</p>
              <h2 id="food-title" className="display display--xl">Good food. Better together.</h2>
              <p className="lede">Plates made for sharing, set down in the middle of the table.</p>
              <div className="cta-row">
                <Link to="/menu" className="btn btn--primary">View Menu</Link>
              </div>
            </Reveal>
            <Reveal mask className="bites__a">
              <figure className="media">
                <div className="frame frame--portrait">
                  <img {...img('sushiBoard', '(min-width: 960px) 46vw, 92vw')} loading="lazy" />
                </div>
                <figcaption>Rolls and dumplings on a wooden board</figcaption>
              </figure>
            </Reveal>
            <Reveal mask className="bites__b">
              <figure className="media">
                <div className="frame frame--square">
                  <img {...img('dumplings', '(min-width: 960px) 26vw, 60vw')} loading="lazy" />
                </div>
                <figcaption>Steamed, herbed, served warm</figcaption>
              </figure>
            </Reveal>
            <Reveal mask className="bites__c">
              <figure className="media">
                <div className="frame frame--square">
                  <img {...img('sushi', '(min-width: 960px) 26vw, 60vw')} loading="lazy" />
                </div>
                <figcaption>Rolls with a warm glaze</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08 People */}
      <section className="section section--sand" aria-labelledby="people-title">
        <div className="container grid people">
          <Reveal mask className="people__a">
            <figure className="media">
              <div className="arch-frame arch-frame--tall">
                <img {...img('lounge', '(min-width: 960px) 36vw, 80vw')} loading="lazy" />
              </div>
            </figure>
          </Reveal>
          <Reveal className="people__text">
            <p className="eyebrow">In good company</p>
            <h2 id="people-title" className="display display--xl">
              The best part of any evening is who you share it with.
            </h2>
            <p className="lede">Couples, friends and groups who come for the room and stay for the conversation.</p>
          </Reveal>
          <Reveal mask className="people__b">
            <figure className="media">
              <div className="arch-frame arch-frame--square">
                <img {...img('yellowMoon', '(min-width: 960px) 26vw, 60vw')} loading="lazy" />
              </div>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 09 Reservation */}
      <section className="section section--dark-deep reserve" aria-labelledby="reserve-title">
        <img className="reserve__media" {...img('signboard', '100vw')} alt="" loading="lazy" />
        <div className="reserve__shade" aria-hidden="true" />
        <div className="container reserve__inner">
          <Reveal className="reserve__copy">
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
