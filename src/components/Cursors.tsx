import { useEffect, useRef, useState, type RefObject } from 'react';

const PEOPLE = [
  { name: 'taher', color: '#ffb547' },
  { name: 'claude-code', color: '#8fb8ff' },
  { name: 'reviewer', color: '#7be0b0' },
];

type P = { x: number; y: number };

/** Collaborative cursors that wander between the workstation's windows. */
export default function Cursors({ host }: { host: RefObject<HTMLElement> }) {
  const [pos, setPos] = useState<P[]>(PEOPLE.map(() => ({ x: -40, y: -40 })));
  const timer = useRef<number>();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = host.current;
    if (!el) return;

    const targets = () => {
      const box = el.getBoundingClientRect();
      const spots: P[] = [];
      el.querySelectorAll<HTMLElement>('.win-bar, .breaker, .agent .meter, .spark, .ledger div, .term .ln').forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.width === 0) return;
        spots.push({ x: r.left - box.left + Math.random() * Math.min(r.width, 220), y: r.top - box.top + r.height * 0.6 });
      });
      return spots;
    };

    const step = () => {
      const spots = targets();
      if (spots.length) {
        setPos((prev) => prev.map((p, i) => (Math.random() < 0.6 || p.x < 0 ? spots[(Math.random() * spots.length) | 0] : { x: p.x + (i - 1) * 14, y: p.y + 6 })));
      }
      timer.current = window.setTimeout(step, 1700 + Math.random() * 900);
    };
    timer.current = window.setTimeout(step, 1200);
    return () => window.clearTimeout(timer.current);
  }, [host]);

  return (
    <div className="cursors" aria-hidden>
      {PEOPLE.map((p, i) => (
        <div className="cur" key={p.name} style={{ transform: `translate(${pos[i].x}px, ${pos[i].y}px)`, transitionDuration: `${1.3 + i * 0.35}s` }}>
          <svg width="18" height="20" viewBox="0 0 18 20">
            <path d="M1 1 L1 16 L5.2 12.2 L8 18.5 L10.6 17.3 L7.9 11.2 L13.5 11.2 Z" fill={p.color} stroke="#0f1424" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          <span style={{ background: p.color }}>{p.name}</span>
        </div>
      ))}
    </div>
  );
}
