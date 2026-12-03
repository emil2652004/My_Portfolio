import { lazy, Suspense } from 'react';
import Hero from '../components/hero/Hero';

// Sections below the hero (and their GSAP ScrollTrigger / Framer Motion code) load as one separate
// chunk. The import starts immediately, so it arrives right after the hero paints.
const loadBelowFold = () => import('./BelowFold');
const BelowFold = lazy(loadBelowFold);
loadBelowFold();

const Home = () => (
  <>
    <Hero />
    <Suspense fallback={<div aria-hidden="true" className="min-h-screen" />}>
      <BelowFold />
    </Suspense>
  </>
);

export default Home;
