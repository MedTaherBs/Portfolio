import { useEffect, useRef, useState } from 'react';

type Breaker = 'closed' | 'open' | 'half';
type Agent = { name: string; sent: number; budget: number };
type Row = { id: number; t: string; kind: 'hold' | 'settle' | 'release' | 'skip'; what: string; amt: string };

const BUDGET = 40;
const fmt = (d: Date) => d.toTimeString().slice(0, 8);
const hex = () => Math.random().toString(16).slice(2, 6);

export default function Orchestrator() {
  const [agents, setAgents] = useState<Agent[]>(
    ['agent-ava', 'agent-kai', 'agent-noor', 'agent-leo'].map((name) => ({ name, sent: Math.floor(Math.random() * 12), budget: BUDGET })),
  );
  const [breaker, setBreaker] = useState<Breaker>('closed');
  const [series, setSeries] = useState<number[]>(() => Array.from({ length: 40 }, () => 4 + Math.random() * 5));
  const [rows, setRows] = useState<Row[]>([]);
  const [tick, setTick] = useState(0);
  const rid = useRef(0);
  const breakerRef = useRef<Breaker>('closed');
  breakerRef.current = breaker;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const iv = setInterval(() => setTick((t) => t + 1), 900);
    return () => clearInterval(iv);
  }, []);

  // circuit breaker: trips every ~22s, probes, recovers
  useEffect(() => {
    if (tick === 0) return;
    const phase = tick % 24;
    if (phase === 14) setBreaker('open');
    else if (phase === 19) setBreaker('half');
    else if (phase === 21) setBreaker('closed');
  }, [tick]);

  useEffect(() => {
    if (tick === 0) return;
    const open = breakerRef.current === 'open';
    const half = breakerRef.current === 'half';
    let sentNow = 0;
    setAgents((as) =>
      as.map((a) => {
        if (open) return a;
        const n = half ? (Math.random() < 0.25 ? 1 : 0) : Math.floor(Math.random() * 3);
        sentNow += n;
        const sent = a.sent + n;
        return sent >= a.budget ? { ...a, sent: 0 } : { ...a, sent }; // refill: new run, fresh budget
      }),
    );
    setSeries((s) => [...s.slice(1), open ? 0.3 : half ? 1.5 : 3 + Math.random() * 7]);

    const now = fmt(new Date());
    const add: Row[] = [];
    const r = Math.random();
    if (open) add.push({ id: rid.current++, t: now, kind: 'skip', what: 'provider 503 · send paused', amt: '—' });
    else if (r < 0.45) add.push({ id: rid.current++, t: now, kind: 'hold', what: `video job ${hex()}`, amt: `-${[6, 12, 18][Math.floor(Math.random() * 3)]} cr` });
    else if (r < 0.85) add.push({ id: rid.current++, t: now, kind: 'settle', what: `job ${hex()} done`, amt: 'settled' });
    else add.push({ id: rid.current++, t: now, kind: 'release', what: `job ${hex()} failed`, amt: 'refunded' });
    setRows((rs) => [...add, ...rs].slice(0, 7));
    void sentNow;
  }, [tick]);

  const max = 11;
  const pts = series.map((v, i) => `${(i / (series.length - 1)) * 300},${46 - (v / max) * 42}`).join(' ');
  const label = breaker === 'closed' ? 'CLOSED' : breaker === 'open' ? 'OPEN' : 'HALF-OPEN';
  const total = agents.reduce((s, a) => s + a.sent, 0);

  return (
    <div className="win" data-cursor-target="monitor">
      <div className="win-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="grow">campaign-engine — monitor</span>
        <span>tick {tick}</span>
      </div>
      <div className="win-body mon">
        <div className="mon-row">
          <span>circuit breaker · email provider</span>
          <span className={`breaker ${breaker}`} aria-live="polite">{label}</span>
        </div>

        <div className="agents" aria-label="Agents and their send budget this run">
          {agents.map((a) => (
            <div className="agent" key={a.name}>
              <span className="name">{a.name}</span>
              <span className={`meter ${breaker === 'open' ? 'paused' : ''}`}>
                <i style={{ width: `${(a.sent / a.budget) * 100}%` }} />
              </span>
              <span className="n">{a.sent}/{a.budget}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="mon-row"><span>sends / tick</span><b>{total} in this run</b></div>
          <svg className="spark" viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden>
            <polyline points={`0,46 ${pts} 300,46`} fill="rgba(255,181,71,.10)" stroke="none" />
            <polyline points={pts} fill="none" stroke="#ffb547" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <div>
          <div className="mon-row"><span>credit ledger · append-only</span><b>escrow</b></div>
          <div className="ledger">
            {rows.map((r) => (
              <div key={r.id}>
                <span>{r.t}</span>
                <span className={`k-${r.kind}`}>{r.kind}</span>
                <span>{r.what}</span>
                <span>{r.amt}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mon-note">A simulation of the SDRCloud campaign engine I built: leased claims, per-run budgets, a breaker and an escrow ledger.</div>
      </div>
    </div>
  );
}
