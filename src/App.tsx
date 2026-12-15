import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { useEffect } from 'react';
import Hero from './components/Hero';
import Work from './components/Work';
import { About, Contact, Header, Projects, Skills } from './components/Rest';

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // A soft light that follows the pointer across any card.
  useEffect(() => {
    const on = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.card, .hl, .metric');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
      <Header />
      <main>
        <Hero />
        <Work />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}
