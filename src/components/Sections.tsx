import { useEffect, useRef, useState } from 'react';
import { awards, education, employer, products, profile, projects, skills, systems, workspaces, type System } from '../data';
import Terminal from './Terminal';
import Orchestrator from './Orchestrator';
import Cursors from './Cursors';

/* ---------- status bar: workspaces are the navigation, keys 1–5 jump ---------- */
export function StatusBar() {
  const [active, setActive] = useState('home');
  const [clock, setClock] = useState('');

  useEffect(() => {
    const tick = () =>
      setClock(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Tunis' }).format(new Date()));
    tick();
    const iv = setInterval(tick, 20_000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    workspaces.forEach((w) => {
      const el = document.getElementById(w.id);
      if (el) io.observe(el);
    });
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      const w = workspaces.find((x) => x.key === e.key);
      if (w) document.getElementById(w.id)?.scrollIntoView({ behavior: 'smooth' });
    };
    window.addEventListener('keydown', onKey);
    return () => {
      io.disconnect();
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <nav className="bar" aria-label="Sections">
      <div className="bar-tags">
        {workspaces.map((w) => (
          <a key={w.id} href={`#${w.id}`} className={`bar-tag ${active === w.id ? 'on' : ''}`} aria-current={active === w.id ? 'true' : undefined}>
            <b>{w.key}</b>{w.label}
          </a>
        ))}
      </div>
      <div className="bar-right">
        <span className="live hide-sm">shipping @ TSAgentics</span>
        <span>Tunis {clock}</span>
      </div>
    </nav>
  );
}

/* ---------- hero ---------- */
export function Hero() {
  const station = useRef<HTMLDivElement>(null);
  return (
    <header id="home" className="hero">
      <div className="wrap">
        <div className="hero-head">
          <figure className="portrait">
            <img src="/taher.jpg" alt="Portrait of Mohamed Taher Ben Slama" width={400} height={400} />
            <figcaption>taher.jpg · Tunis</figcaption>
          </figure>
          <div>
            <div className="eyebrow">// full stack software engineer</div>
            <h1>
              Mohamed Taher<br />
              Ben Slama<span>.</span>
            </h1>
          </div>
        </div>

        <div className="hero-sub">
          <p>
            I build the parts of AI products that have to be right: <strong>multi-agent orchestration, billing ledgers, state machines</strong> and fast,
            crawlable front ends. Three production products for US clients, 1,350+ commits in 2026.
          </p>
          <div className="ctas">
            <a className="btn primary" href={profile.cv} target="_blank" rel="noreferrer">Download CV</a>
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <div className="station" ref={station}>
          <Terminal />
          <Orchestrator />
          <Cursors host={station} />
        </div>
      </div>
    </header>
  );
}

/* ---------- work as a git log ---------- */
export function Work() {
  return (
    <section id="work" className="sec">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>What I'm shipping</h2>
          <span className="path">~/work $ <b>git log --author=taher</b></span>
        </div>
        <div className="employer reveal">
          <span><strong>{employer.title}</strong> · {employer.company}</span>
          <span>{employer.where} · {employer.dates}</span>
        </div>
        <div className="log">
          {products.map((p) => (
            <article className="commit reveal" key={p.id}>
              <div className="rail"><i /></div>
              <div>
                <div className="commit-top">
                  <h3>{p.name}</h3>
                  <span className="meta"><b>{p.commits} commits</b> · {p.dates}</span>
                </div>
                <p className="kind">{p.kind}</p>
                <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                <div className="commit-grid">
                  <div className="points">
                    {p.points.map((pt) => (
                      <div key={pt.title}>
                        <h4>{pt.title}</h4>
                        <p>{pt.body}</p>
                      </div>
                    ))}
                  </div>
                  <div className="diff">
                    <div className="diff-head">{p.diffs.some((d) => d.before) ? `impact.diff — measured, before → after` : 'impact — from git and ADRs'}</div>
                    <div className="diff-body">
                      {p.diffs.map((d) => (
                        <div key={d.label}>
                          {d.before && (
                            <div className="diff-ln minus"><span className="sign">−</span><span>{d.label}</span><span className="v">{d.before}</span></div>
                          )}
                          <div className="diff-ln plus"><span className="sign">+</span><span>{d.label}</span><span className="v">{d.after}</span></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- systems: each card steps through its real states ---------- */
function Fsm({ sys, step }: { sys: System; step: number }) {
  const i = step % sys.states.length;
  return (
    <div className="fsm" aria-label={`States: ${sys.states.join(', ')}`}>
      {sys.states.map((s, k) => (
        <span key={k} style={{ display: 'contents' }}>
          {k > 0 && <span className="arr">→</span>}
          <span className={`st ${k === i ? 'on' : ''} ${k === i && sys.trip === k ? 'bad' : ''}`}>{s}</span>
        </span>
      ))}
    </div>
  );
}

export function Systems() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const iv = setInterval(() => setStep((s) => s + 1), 1400);
    return () => clearInterval(iv);
  }, []);
  return (
    <section id="systems" className="sec">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>Systems I've designed</h2>
          <span className="path">~/systems $ <b>cat docs/adr/*.md</b></span>
        </div>
        <p className="lede reveal">Patterns I chose, wrote up as ADRs and run in production. Each card cycles through the states the system really moves through.</p>
        <div className="sys-grid">
          {systems.map((s) => (
            <article className="sys reveal" key={s.name}>
              <header>
                <h3>{s.name}</h3>
                <span className="where">{s.where}</span>
              </header>
              <p>{s.body}</p>
              <Fsm sys={s} step={step} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- projects ---------- */
export function Projects() {
  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>Side projects &amp; internships</h2>
          <span className="path">~/projects $ <b>ls -t</b></span>
        </div>
        <div className="proj-list">
          {projects.map((p) => {
            const inner = (
              <>
                <span className="yr">{p.year}</span>
                <div>
                  <h3>{p.name} {p.href && <span className="go">↗ repo</span>}</h3>
                  <p>{p.blurb}</p>
                  <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                </div>
                {p.image ? <img className="thumb" src={p.image} alt="" loading="lazy" /> : <span />}
              </>
            );
            return p.href ? (
              <a className="proj reveal" key={p.name} href={p.href} target="_blank" rel="noreferrer">{inner}</a>
            ) : (
              <div className="proj reveal" key={p.name}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- about ---------- */
export function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>About</h2>
          <span className="path">~ $ <b>cat README.md</b></span>
        </div>
        <div className="about">
          <div className="about-text reveal">
            <p>
              I'm a software engineer from Tunisia working remotely with US teams at <strong>TSAgentics</strong> and <strong>experience.com</strong>.
              I joined SDRCloud at its first commits and now own large parts of it, from the architecture decision record to the last pixel of the UI.
            </p>
            <p>
              I like problems where being slightly wrong is expensive: money moving through a ledger, an agent emailing the same person twice, a
              funnel that silently goes backwards. I fix them with boring, provable tools: state machines, idempotency keys, characterization tests and CI gates.
            </p>
            <p>
              I work with an agentic setup (Claude Code with my own hooks, sub-agents and skills) to ship fast without lowering the bar. Before all of
              this I was, and still am, a competitive programmer.
            </p>
          </div>
          <div className="kv reveal">
            {Object.entries(skills).map(([k, v]) => (
              <div key={k}>
                <h4>{k}</h4>
                <ul>{v.map((s) => <li className="chip" key={s}>{s}</li>)}</ul>
              </div>
            ))}
            <div>
              <h4>education</h4>
              <div className="rows">{education.map((e) => <div key={e.what}>{e.what}, {e.where}<span>{e.when}</span></div>)}</div>
            </div>
            <div>
              <h4>awards</h4>
              <div className="rows">{awards.map((a) => <div key={a}>{a}</div>)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
export function Contact() {
  return (
    <section id="contact" className="sec">
      <div className="wrap">
        <div className="contact">
          <h2 className="reveal">Building something<br />that has to <em>work</em>?</h2>
          <div className="links reveal">
            <a href={`mailto:${profile.email}`}>email<span>{profile.email}</span></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin<span>in/med-taher-ben-slama</span></a>
            <a href={profile.github} target="_blank" rel="noreferrer">github<span>MedTaherBs</span></a>
            <a href={profile.cv} target="_blank" rel="noreferrer">cv.pdf<span>one page, updated Nov 2026</span></a>
          </div>
        </div>
        <footer className="foot">
          <span>© 2026 {profile.name}</span>
          <span>built with React, TypeScript and Vite · press 1–5 to jump</span>
        </footer>
      </div>
    </section>
  );
}

/* reveal-on-scroll, once. A plain scroll check: anything at or above the
   viewport's bottom edge is shown, so fast scrolls and jumps never leave
   content hidden. */
export function useReveal() {
  useEffect(() => {
    let pending = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const check = () => {
      const edge = window.innerHeight * 0.95;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < edge) {
          el.classList.add('in');
          return false;
        }
        return true;
      });
      if (!pending.length) window.removeEventListener('scroll', check);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);
}
