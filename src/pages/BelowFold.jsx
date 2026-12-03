import { useEffect } from 'react';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import CompanyProjects from '../components/sections/CompanyProjects';
import Projects from '../components/sections/Projects';
import Education from '../components/sections/Education';
import Contact from '../components/sections/Contact';
import Marquee from '../components/ui/Marquee';
import { useSpotlight } from '../hooks/useSpotlight';
import { ScrollTrigger } from '../lib/gsap';

// Everything after the hero. Loaded as its own chunk right after first paint (see Home.jsx).
export default function BelowFold() {
  useSpotlight();

  useEffect(() => {
    // If the page was opened on a hash (e.g. /#projects) the target did not exist yet: scroll to it now.
    const { hash } = window.location;
    if (hash) requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView());

    // Recalculate scroll-trigger positions once fonts and images have settled the layout.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <>
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <CompanyProjects />
      <Projects />
      <Education />
      <Contact />
    </>
  );
}
