import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { img, site, type MediaId } from '../content';
import { usePageMeta } from '../lib/usePageMeta';

interface Item { id: MediaId; caption: string }

// The official menu was not supplied. These are previously featured photographs only.
// No dish names, prices, ingredients or availability are shown.
const food: Item[] = [
  { id: 'sushiBoard', caption: 'Rolls on a wooden board' },
  { id: 'dumplings', caption: 'Steamed, herbed, served warm' },
  { id: 'tray', caption: 'Golden bites with pickled onion' },
  { id: 'sushi', caption: 'Rolls with a warm glaze' },
];

const drinks: Item[] = [
  { id: 'cocktailHand', caption: 'Poured for the table' },
  { id: 'cocktailSushi', caption: 'Red serve beside the rolls' },
  { id: 'niche', caption: 'Two glasses at the bar' },
];

export default function Menu() {
  usePageMeta('Menu', 'Food and drinks at People & Co, Kalyani Nagar, Pune. Ask the venue for the current menu.');

  return (
    <main id="main">
      <section className="page-intro">
        <div className="container grid page-intro__grid">
          <Reveal className="page-intro__text">
            <p className="eyebrow">Menu</p>
            <h1 className="display display--hero">Good food. Better together.</h1>
            <p className="lede">
              These are previously featured plates and drinks, not the current menu. For today's food and
              beverage list, call the venue or message us on Instagram.
            </p>
            <div className="cta-row">
              <a href={site.phoneHref} className="btn btn--primary">Call for the current menu</a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-dark">
                Message on Instagram
              </a>
            </div>
          </Reveal>
          <Reveal mask className="page-intro__media">
            <figure className="media">
              <div className="arch-frame arch-frame--tall">
                <img {...img('sushiBoard', '(min-width: 960px) 40vw, 90vw')} />
              </div>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section section--ivory" aria-labelledby="food-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow" id="food-title">Food · previously featured</p>
          </Reveal>
          <ul className="gallery-grid">
            {food.map((item, i) => (
              <li key={item.id} className={`gallery-grid__item gallery-grid__item--${i % 3}`}>
                <Reveal mask>
                  <figure className="media">
                    <div className="frame frame--portrait">
                      <img {...img(item.id, '(min-width: 960px) 30vw, 46vw')} loading="lazy" />
                    </div>
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--espresso" aria-labelledby="drinks-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow eyebrow--gold">Cocktails · previously featured</p>
            <h2 id="drinks-title" className="display display--xl">Raise a glass.</h2>
          </Reveal>
          <ul className="gallery-grid gallery-grid--reverse">
            {drinks.map((item, i) => (
              <li key={item.id} className={`gallery-grid__item gallery-grid__item--${(i + 1) % 3}`}>
                <Reveal mask>
                  <figure className="media">
                    <div className="frame frame--portrait">
                      <img {...img(item.id, '(min-width: 960px) 30vw, 46vw')} loading="lazy" />
                    </div>
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="cta-band">
            <h2 className="display display--md">Want to know what is pouring tonight?</h2>
            <div className="cta-row">
              <Link to="/reservations" className="btn btn--primary">Enquire about a table</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
