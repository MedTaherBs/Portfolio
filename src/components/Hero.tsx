import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { marquee, profile } from '../data';
import Terminal from './Terminal';
import { ease, rise, stagger } from './ui';

const NAME = ['Mohamed Taher', 'Ben Slama'];

export default function Hero() {
  const desk = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: desk, offset: ['start end', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0.4, 1], [0, 70]);
  const termY = useTransform(scrollYProgress, [0.4, 1], [0, -40]);
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <motion.div className="hero-top" initial="hidden" animate="show" variants={stagger(0.09, 0.1)}>
          <div>
            <motion.div className="status" variants={rise}>
              <span className="pulse"><i /></span>Working with TSAgentics &amp; experience.com
            </motion.div>
            <h1 aria-label={profile.name}>
              {NAME.map((line, i) => (
                <span className="mask" key={line} aria-hidden>
                  <motion.span
                    className="mask-in"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1, ease, delay: 0.15 + i * 0.12 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>
          <div className="hero-copy">
            <motion.p className="lead" variants={rise}>
              Full stack engineer. I build <b>AI products that hold up in production</b>: agents, billing, permissions, and fast websites.
            </motion.p>
            <motion.div className="ctas" variants={rise}>
              <a className="btn dark" href={`mailto:${profile.email}`}>Email me</a>
              <a className="btn" href={profile.cv} target="_blank" rel="noreferrer">Download CV</a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </motion.div>
          </div>
        </motion.div>

        <div className="desk" ref={desk}>
          <motion.div style={{ y: photoY }}>
          <motion.figure
            className="portrait"
            initial={{ clipPath: 'inset(12% 12% 12% 12% round 24px)', opacity: 0 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.35 }}
          >
            <motion.img
              src="/taher.jpg"
              alt="Mohamed Taher Ben Slama"
              width={400}
              height={400}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease, delay: 0.35 }}
            />
            <figcaption><MapPin size={13} /> Tunis · remote for US teams</figcaption>
          </motion.figure>
          </motion.div>
          <motion.div
            className="desk-term"
            style={{ y: termY }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease, delay: 0.55 }}
          >
            <Terminal />
          </motion.div>
        </div>
      </div>

      <motion.div className="marquee" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }} aria-label="Technologies I use">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((s, i) => (
            <span className="logo" key={i} aria-hidden={i >= marquee.length}>
              <s.icon size={20} color={s.color} />
              {s.name}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
