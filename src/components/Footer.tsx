import { Link } from 'react-router-dom';
import { nav, site } from '../content';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__arch" aria-hidden="true" />
      <div className="container site-footer__inner">
        <p className="site-footer__wordmark" aria-hidden="true">People &amp; Co</p>

        <div className="site-footer__grid">
          <nav aria-label="Footer">
            <p className="eyebrow">Explore</p>
            <ul className="plain-list">
              <li><Link to="/">Home</Link></li>
              {nav.map((item) => (
                <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Visit</p>
            <p>{site.locality}</p>
            <p><a href={site.phoneHref}>{site.phoneDisplay}</a></p>
            <p>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram @peopleandco__
              </a>
            </p>
          </div>

          <div>
            <p className="eyebrow">Reservations</p>
            <p><Link to="/reservations">Request a table</Link></p>
          </div>
        </div>

        <div className="site-footer__legal">
          <p>© {new Date().getFullYear()} People &amp; Co. All rights reserved.</p>
          <p>
            Independent creative concept. This is not an official People &amp; Co website and is not
            endorsed by the venue.
          </p>
        </div>
      </div>
    </footer>
  );
}
