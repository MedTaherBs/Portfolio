import { useEffect, useState } from 'react';
import { awards, education, practices, products, profile, projects, skills, type Product } from '../data';
import Terminal from './Terminal';

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Lock = () => (
  <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden>
    <path d="M3.5 5V3.8a2.5 2.5 0 0 1 5 0V5h.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h.5Zm1 0h3V3.8a1.5 1.5 0 0 0-3 0V5Z" />
  </svg>
);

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
        <a className="brand" href="#top">Taher Ben Slama <span>· software engineer</span></a>
        <nav className="nav" aria-label="Sections">
          <a className="link" href="#work">Work</a>
          <a className="link" href="#projects">Projects</a>
          <a className="link" href="#about">About</a>
          <a className="link" href="#contact">Contact</a>
          <a className="btn dark" href={profile.cv} target="_blank" rel="noreferrer">Download CV</a>
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <div>
          <div className="status fade"><i />Working with TSAgentics &amp; experience.com</div>
          <h1 className="fade d1">Mohamed Taher<br />Ben Slama</h1>
          <p className="lead fade d2">
            Full stack engineer. I build <b>AI products that hold up in production</b>: agents, billing, permissions, and fast websites.
          </p>
          <p className="sub fade d3">
            Founding engineer at <a href="https://sdrcloud.ai" target="_blank" rel="noreferrer">SDRCloud</a>, and currently shipping{' '}
            <a href="https://voce.com" target="_blank" rel="noreferrer">VOCE</a> and the{' '}
            <a href="https://ayrwellness.com" target="_blank" rel="noreferrer">Ayr Wellness</a> website. Based in Tunis, working with US teams.
          </p>
          <div className="ctas fade d4">
            <a className="btn dark" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <div className="desk fade d2">
          <figure className="portrait">
            <img src="/taher.jpg" alt="Mohamed Taher Ben Slama" width={400} height={400} />
            <figcaption>Tunis, TN</figcaption>
          </figure>
          <Terminal />
        </div>
      </div>
    </section>
  );
}

function ProductBlock({ p }: { p: Product }) {
  return (
    <article className="product" id={p.id}>
      <div className="p-head">
        <h3>{p.name}</h3>
        <span className="meta"><b>{p.role}</b> · {p.dates}</span>
      </div>
      <p className="p-kind">{p.kind}</p>

      <a className="browser" href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.domain}`}>
        <div className="chrome">
          <span className="dots"><i /><i /><i /></span>
          <span className="url"><Lock />{p.domain}</span>
          <span className="visit">Visit site ↗</span>
        </div>
        <img src={p.shot} alt={`The ${p.name} website`} loading="lazy" width={1440} height={743} />
      </a>

      <div className="p-body">
        <div className="built">
          <h4>What I built</h4>
          <ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
        <div className="results">
          <h4>Results</h4>
          <dl>
            {p.results.map((r) => (
              <div className="row" key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.before && <><s>{r.before}</s><span className="arrow">→</span></>}{r.after}</dd>
              </div>
            ))}
          </dl>
          <div className="stack">{p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2>Work</h2>
          <p>Three products in production for US clients, all since February 2026, through TSAgentics and experience.com.</p>
        </div>
        {products.map((p) => <ProductBlock p={p} key={p.id} />)}

        <div className="practices" style={{ marginTop: 'clamp(72px, 10vw, 120px)' }}>
          {practices.map((x) => (
            <div className="practice" key={x.name}>
              <h3>{x.name}</h3>
              <p>{x.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2>Projects</h2>
          <p>Side projects and internships, most of them on my GitHub.</p>
        </div>
        <div className="grid">
          {projects.map((p) => {
            const inner = (
              <>
                <div className="pic">
                  {p.image ? (
                    <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
                  ) : (
                    <div className="cover" aria-hidden>
                      {(p.cover ?? '').split('\n').map((l, i) => (
                        <div key={i}>{l.startsWith('>') ? <><span className="p">›</span>{l.slice(1)}</> : l}</div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="info">
                  <div className="t"><h3>{p.name}</h3><span className="yr">{p.year}</span></div>
                  <p>{p.blurb}</p>
                  <div className="stack">{p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
                  {p.href && <span className="repo">View on GitHub ↗</span>}
                </div>
              </>
            );
            return p.href ? (
              <a className="card" key={p.name} href={p.href} target="_blank" rel="noreferrer">{inner}</a>
            ) : (
              <div className="card" key={p.name}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2>About</h2>
        </div>
        <div className="about">
          <div className="bio">
            <p>I’m a software engineer from Tunisia. I like the parts of a product where small mistakes get expensive, and I take the time to get them right.</p>
            <p>
              Since February 2026 I’ve worked remotely with TSAgentics and experience.com. I joined SDRCloud at its first commit and now look after large
              parts of it, from the design notes to the screens people use. I also work on VOCE and on the Ayr Wellness website.
            </p>
            <p>
              My usual way of working: write the decision down, pin the current behavior with tests, then change it. I use Claude Code with my own hooks
              and sub-agents to move quickly without skipping that.
            </p>
            <p>Away from work I do competitive programming. I was a TCPC finalist in 2025 and 2026.</p>
          </div>
          <div className="facts">
            <div>
              <h3>Skills</h3>
              {skills.map(([k, v]) => <div className="row" key={k}><span>{k}</span>{v}</div>)}
            </div>
            <div>
              <h3>Education</h3>
              {education.map((e) => <div className="row r" key={e.what}>{e.what}, {e.where}<span>{e.when}</span></div>)}
            </div>
            <div>
              <h3>Awards</h3>
              {awards.map((a) => <div className="row r" key={a.what}>{a.what}<span>{a.when}</span></div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2>Let’s build something that works.</h2>
        <p>I’m open to full stack and AI engineering roles. Email is the fastest way to reach me.</p>
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email} <Arrow /></a>
        <div className="c-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.cv} target="_blank" rel="noreferrer">CV (PDF)</a>
        </div>
        <footer className="foot">
          <span>© 2026 {profile.name}</span>
          <span>Built with React and TypeScript</span>
        </footer>
      </div>
    </section>
  );
}
