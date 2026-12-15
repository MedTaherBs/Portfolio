import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap, Mail } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { SiGithub } from 'react-icons/si';
import { awards, education, profile, projects, skillGroups, type Project } from '../data';
import { Reveal, SplitWords, rise, stagger } from './ui';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`top ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap">
        <a className="brand" href="#top"><span className="mono-mark">TB</span>Taher Ben Slama</a>
        <nav className="nav" aria-label="Sections">
          <a className="link" href="#work">Work</a>
          <a className="link" href="#skills">Skills</a>
          <a className="link" href="#projects">Projects</a>
          <a className="link" href="#about">About</a>
          <a className="btn dark sm" href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

/* ---------- skills: icon cards ---------- */
export function Skills() {
  return (
    <section id="skills" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2><SplitWords text="Skills & tools" /></h2>
          <Reveal><p>What I use to ship, grouped by where it sits in a product.</p></Reveal>
        </div>
        <motion.div className="skills" initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }} variants={stagger(0.07)}>
          {skillGroups.map((g, gi) => (
            <motion.div className={`card skill-card ${gi === 0 ? 'wide' : ''} ${gi === 3 ? 'wide' : ''}`} key={g.title} variants={rise} whileHover={{ y: -4 }}>
              <div className="skill-head">
                <h3>{g.title}</h3>
                <p>{g.blurb}</p>
              </div>
              <motion.ul className="chips" variants={stagger(0.035)}>
                {g.items.map((s) => (
                  <motion.li className="chip" key={s.name} variants={{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } }} whileHover={{ y: -2 }}>
                    <s.icon size={17} color={s.color} />
                    {s.name}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- projects: tilt cards ---------- */
function ProjectCard({ p }: { p: Project }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 200, damping: 20 });
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => { mx.set(0.5); my.set(0.5); };

  const inner = (
    <>
      <div className="pic">
        {p.image ? (
          <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
        ) : (
          <div className="cover" aria-hidden>
            {(p.cover ?? '').split('\n').map((l, i) => (
              <div key={i}>{l.startsWith('>') ? <><span className="p">›</span>{l.slice(1)}</> : <span className="ok">{l}</span>}</div>
            ))}
          </div>
        )}
        <span className="yr">{p.year}</span>
      </div>
      <div className="info">
        <h3>{p.name} {p.href && <ArrowUpRight size={17} className="go" />}</h3>
        <p>{p.blurb}</p>
        <div className="stack">{p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
      </div>
    </>
  );
  const props = {
    className: 'card project',
    style: { rotateX: rx, rotateY: ry, transformPerspective: 900 },
    variants: rise,
    onMouseMove: onMove,
    onMouseLeave: reset,
  };
  return p.href ? (
    <motion.a {...props} href={p.href} target="_blank" rel="noreferrer">{inner}</motion.a>
  ) : (
    <motion.div {...props}>{inner}</motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2><SplitWords text="Side projects" /></h2>
          <Reveal>
            <p>Internships and things I built to learn. <a className="inline" href={profile.github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={14} /></a></p>
          </Reveal>
        </div>
        <motion.div className="grid" initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }} variants={stagger(0.08)}>
          {projects.map((p) => <ProjectCard p={p} key={p.name} />)}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- about ---------- */
export function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap about">
        <div className="bio">
          <h2><SplitWords text="About me" /></h2>
          <Reveal><p className="big">I’m a software engineer from Tunisia. I like the parts of a product where small mistakes get expensive, and I take the time to get them right.</p></Reveal>
          <Reveal delay={0.05}>
            <p>Since February 2026 I’ve worked remotely with TSAgentics and experience.com. I joined SDRCloud at its first commit and now look after large parts of it, from the design notes to the screens people use.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>My way of working: write the decision down, pin the current behavior with tests, then change it. I use Claude Code with my own hooks and sub-agents to move fast without skipping that.</p>
          </Reveal>
        </div>
        <motion.div className="side" initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }} variants={stagger(0.08)}>
          <motion.div className="card info-card" variants={rise}>
            <div className="ic-head"><span className="p-icon"><GraduationCap size={20} strokeWidth={1.8} /></span><h3>Education</h3></div>
            {education.map((e) => (
              <div className="ic-row" key={e.what}>
                <div><b>{e.what}</b><span>{e.where}</span></div>
                <em>{e.when}</em>
              </div>
            ))}
          </motion.div>
          <motion.div className="card info-card" variants={rise}>
            <div className="ic-head"><span className="p-icon"><Award size={20} strokeWidth={1.8} /></span><h3>Competitive programming</h3></div>
            {awards.map((a) => (
              <div className="ic-row" key={a.what + a.when}>
                <div><b>{a.what}</b><span>{a.detail}</span></div>
                <em>{a.when}</em>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="glow" aria-hidden />
      <div className="wrap">
        <h2><SplitWords text="Let’s build something that works." /></h2>
        <Reveal><p>I’m open to full stack and AI engineering roles. Email is the fastest way to reach me.</p></Reveal>
        <Reveal delay={0.1}>
          <a className="mail" href={`mailto:${profile.email}`}><Mail size={22} />{profile.email}<ArrowUpRight size={22} /></a>
        </Reveal>
        <Reveal delay={0.15} className="c-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer"><SiGithub size={15} /> GitHub</a>
          <a href={profile.cv} target="_blank" rel="noreferrer">CV (PDF)</a>
        </Reveal>
        <footer className="foot">
          <span>© 2026 {profile.name}</span>
          <span>Designed and built with React, TypeScript and Framer Motion</span>
        </footer>
      </div>
    </section>
  );
}
