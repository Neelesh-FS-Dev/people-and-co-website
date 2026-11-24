import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { nav, site } from '../content';
import { pauseSmoothScroll, resumeSmoothScroll } from '../lib/smoothScroll';

function ArchMark() {
  return (
    <svg className="arch-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M7 27V15a9 9 0 0 1 18 0v12" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 27V16a4 4 0 0 1 8 0v11" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
    </svg>
  );
}

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  // Inner pages are always solid. The homepage goes solid after the hero.
  // Toggles a class directly to avoid re-rendering on scroll.
  useEffect(() => {
    const onScroll = () => {
      const solid = pathname !== '/' || window.scrollY > window.innerHeight * 0.6;
      headerRef.current?.classList.toggle('is-solid', solid);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  // Close the mobile menu on route change.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const openMenu = () => {
    dialogRef.current?.showModal();
    document.documentElement.classList.add('is-locked');
    pauseSmoothScroll();
    toggleRef.current?.setAttribute('aria-expanded', 'true');
  };
  const closeMenu = () => {
    dialogRef.current?.close();
  };

  return (
    <header ref={headerRef} className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand" aria-label="People & Co, home">
          <ArchMark />
          <span className="brand__word">People &amp; Co</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className="site-nav__link">
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link to="/reservations" className="btn btn--ghost btn--small site-header__reserve">
            Reserve a table
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-haspopup="dialog"
            aria-expanded="false"
            aria-controls="mobile-menu"
            onClick={openMenu}
          >
            <span>Menu</span>
          </button>
        </div>
      </div>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        className="mobile-menu"
        aria-label="Site navigation"
        onClose={() => {
          document.documentElement.classList.remove('is-locked');
          resumeSmoothScroll();
          toggleRef.current?.setAttribute('aria-expanded', 'false');
        }}
      >
        <div className="mobile-menu__top">
          <span className="brand__word">People &amp; Co</span>
          <button type="button" className="btn btn--ghost btn--small" onClick={closeMenu}>
            Close
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="mobile-menu__links">
            <li><Link to="/" onClick={closeMenu}>Home</Link></li>
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={closeMenu}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__foot">
          <a href={site.phoneHref}>{site.phoneDisplay}</a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <button type="button" className="btn btn--ghost mobile-menu__close" onClick={closeMenu}>
            Close menu
          </button>
        </div>
      </dialog>
    </header>
  );
}
