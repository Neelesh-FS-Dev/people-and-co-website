import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import { jumpTo, startSmoothScroll } from './lib/smoothScroll';

// Route-level code splitting: the homepage is eager, the rest load on demand.
const Space = lazy(() => import('./pages/Space'));
const Menu = lazy(() => import('./pages/Menu'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Reservations = lazy(() => import('./pages/Reservations'));

function ScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    // Keep the browser's scroll position on back/forward; start at the top on new navigation.
    if (type === 'POP' || hash) return;
    jumpTo(0);
  }, [pathname, hash, type]);
  return null;
}

function NotFound() {
  return (
    <main id="main" className="container not-found">
      <p className="eyebrow">Not found</p>
      <h1 className="display display--lg">This page has left the building.</h1>
      <p className="lede">
        <a href="/">Return to the homepage</a>
      </p>
    </main>
  );
}

export default function App() {
  useEffect(() => startSmoothScroll(), []);
  const { pathname } = useLocation();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollOnNavigate />
      <Header />
      <ErrorBoundary resetKey={pathname}>
        <Suspense fallback={<div className="route-loading" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/the-space" element={<Space />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
      <Footer />
    </>
  );
}
