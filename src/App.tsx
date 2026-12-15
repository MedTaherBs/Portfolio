import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Hero from './components/Hero';
import Work from './components/Work';
import { About, Contact, Header, Projects, Skills } from './components/Rest';

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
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
