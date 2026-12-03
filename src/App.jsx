import { lazy, Suspense, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Background from './components/ui/Background';
import JourneyRail from './components/ui/JourneyRail';
import Loader from './components/ui/Loader';
import Cursor from './components/ui/Cursor';
import Home from './pages/Home';

// Living style guide, available only in dev at /?design (tree-shaken from production builds).
const DesignSystem = import.meta.env.DEV ? lazy(() => import('./pages/DesignSystem')) : null;
const showDesignSystem = import.meta.env.DEV && new URLSearchParams(window.location.search).has('design');

function App() {
  // Lenis smooth scrolling: fetched after first paint, skipped for reduced-motion users.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let stop;
    let cancelled = false;
    import('./lib/smoothScroll').then((mod) => {
      if (!cancelled) stop = mod.startSmoothScroll();
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Loader />
      <Cursor />
      <Background />
      <JourneyRail />
      <Navbar />
      <main id="main" className="flex-grow">
        {showDesignSystem ? (
          <Suspense fallback={null}>
            <DesignSystem />
          </Suspense>
        ) : (
          <Home />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
