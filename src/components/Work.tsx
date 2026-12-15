import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { practices, products, type Product } from '../data';
import { CountUp, Reveal, SplitWords, ease, rise, stagger } from './ui';

function Browser({ p, eager = false }: { p: Product; eager?: boolean }) {
  return (
    <a className="browser" href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.domain}`}>
      <div className="chrome">
        <span className="dots"><i /><i /><i /></span>
        <span className="url"><Lock size={11} />{p.domain}</span>
        <span className="visit">Visit <ArrowUpRight size={13} /></span>
      </div>
      <img src={p.shot} alt={`The ${p.name} website`} loading={eager ? 'eager' : 'lazy'} width={1440} height={743} />
    </a>
  );
}

function Panel({ p, index, onActive }: { p: Product; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => { if (inView) onActive(index); }, [inView, index, onActive]);

  return (
    <motion.article
      ref={ref}
      className="panel"
      id={p.id}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      variants={stagger(0.07)}
    >
      <motion.div className="panel-meta" variants={rise}>
        <span className="pill" style={{ ['--tint' as string]: p.tint }}>{p.role}</span>
        <span>{p.dates}</span>
      </motion.div>
      <motion.h3 variants={rise}>{p.name}</motion.h3>
      <motion.p className="panel-kind" variants={rise}>{p.kind}</motion.p>

      <motion.div className="m-shot" variants={rise}><Browser p={p} /></motion.div>

      <div className="hl-grid">
        {p.highlights.map((h) => (
          <motion.div className="hl" key={h.title} variants={rise}>
            <span className="hl-icon" style={{ color: p.tint, background: `${p.tint}14` }}><h.icon size={18} strokeWidth={2} /></span>
            <div>
              <h4>{h.title}</h4>
              <p>{h.body}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="metrics">
        {p.metrics.map((m) => (
          <motion.div className="metric" key={m.label} variants={rise}>
            <strong><CountUp value={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} /></strong>
            <span>{m.label}</span>
            {m.from && <em>{m.from}</em>}
          </motion.div>
        ))}
      </div>

      <motion.div className="panel-foot" variants={rise}>
        <div className="stack">{p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
        <a className="visit-link" href={p.url} target="_blank" rel="noreferrer">{p.domain} <ArrowUpRight size={15} /></a>
      </motion.div>
    </motion.article>
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const p = products[active];

  return (
    <section id="work" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2><SplitWords text="Selected work" /></h2>
          <Reveal><p>Three products in production for US clients, through TSAgentics and experience.com.</p></Reveal>
        </div>

        <div className="show">
          <div className="show-list">
            {products.map((x, i) => <Panel key={x.id} p={x} index={i} onActive={setActive} />)}
          </div>

          <div className="show-stage" aria-hidden>
            <div className="stage-sticky">
              <motion.div className="stage-bg" animate={{ backgroundColor: `${p.tint}1f` }} transition={{ duration: 0.8, ease }} />
              <div className="stage-frame">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 40, scale: 0.96, rotateX: 8 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                    exit={{ opacity: 0, y: -30, scale: 0.97 }}
                    transition={{ duration: 0.7, ease }}
                  >
                    <Browser p={p} eager />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="stage-nav">
                {products.map((x, i) => (
                  <a key={x.id} href={`#${x.id}`} className={i === active ? 'on' : ''} tabIndex={-1}>
                    <i style={{ background: i === active ? x.tint : undefined }} />{x.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="practices-head">
          <h3><SplitWords text="How I build" /></h3>
        </div>
        <motion.div className="practices" initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }} variants={stagger(0.08)}>
          {practices.map((x) => (
            <motion.div className="card practice" key={x.title} variants={rise} whileHover={{ y: -4 }}>
              <span className="p-icon"><x.icon size={20} strokeWidth={1.8} /></span>
              <h4>{x.title}</h4>
              <p>{x.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
