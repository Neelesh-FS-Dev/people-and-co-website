import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { img, site } from '../content';
import { usePageMeta } from '../lib/usePageMeta';

// The official menu was not supplied. This page shows previously featured imagery only and
// sends visitors to the venue for the current list. No dishes, prices or ingredients are invented.
export default function Menu() {
  usePageMeta('Menu', 'Food and drinks at People & Co, Kalyani Nagar, Pune. Ask the venue for the current menu.');

  return (
    <main id="main">
      <section className="page-hero page-hero--short" aria-labelledby="menu-title">
        <div className="container">
          <p className="eyebrow">Menu</p>
          <h1 id="menu-title" className="display display--hero">Good food. Better together.</h1>
          <p className="lede">
            This page shows previously featured plates and drinks. It is not the current menu.
            For today's food and beverage list, call the venue or message us on Instagram.
          </p>
          <div className="cta-row">
            <a href={site.phoneHref} className="btn btn--primary">Call for the current menu</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              Message on Instagram
            </a>
          </div>
        </div>
      </section>

      <section className="section section--ivory" aria-labelledby="food-section">
        <div className="container">
          <p className="eyebrow" id="food-section">Food · previously featured</p>
          <div className="menu-grid">
            <Reveal mask className="menu-grid__a">
              <figure>
                <img {...img('sushi', '(min-width: 900px) 50vw, 100vw')} alt={img('sushi').alt} loading="lazy" />
                <figcaption>Rolls on a shared board</figcaption>
              </figure>
            </Reveal>
            <Reveal mask className="menu-grid__b">
              <figure>
                <img {...img('dumplings', '(min-width: 900px) 35vw, 100vw')} alt={img('dumplings').alt} loading="lazy" />
                <figcaption>Small plates, served warm</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--espresso" aria-labelledby="drinks-section">
        <div className="container">
          <p className="eyebrow eyebrow--gold" id="drinks-section">Cocktails · previously featured</p>
          <div className="menu-grid menu-grid--reverse">
            <Reveal mask className="menu-grid__b">
              <figure>
                <img {...img('cocktailPink', '(min-width: 900px) 35vw, 100vw')} alt={img('cocktailPink').alt} loading="lazy" />
                <figcaption>A red serve with fruit garnish</figcaption>
              </figure>
            </Reveal>
            <Reveal mask className="menu-grid__a">
              <figure>
                <img {...img('cocktailHand', '(min-width: 900px) 50vw, 100vw')} alt={img('cocktailHand').alt} loading="lazy" />
                <figcaption>Poured for the table</figcaption>
              </figure>
            </Reveal>
          </div>
          <div className="cta-band">
            <Reveal>
              <h2 className="display display--md">Want to know what is pouring tonight?</h2>
              <div className="cta-row">
                <Link to="/reservations" className="btn btn--primary">Enquire about a table</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
