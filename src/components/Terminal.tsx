import { useEffect, useRef, useState, type ReactNode } from 'react';
import { products, profile, projects } from '../data';

type Out = { t: string; c?: 'dim' | 'ok' | 'hi' | 'err' | 'acc' };
type Scene = { cmd: string; out: Out[] };

/** What the terminal types on its own, on a loop. */
const SCENES: Scene[] = [
  {
    cmd: 'whoami',
    out: [{ t: 'taher', c: 'hi' }, { t: 'full stack engineer · Tunis → US teams', c: 'dim' }],
  },
  {
    cmd: 'ls ~/work',
    out: products.map((p) => ({ t: `${p.domain.padEnd(20)}${p.role.toLowerCase()}` })),
  },
  {
    cmd: 'git log --oneline -4',
    out: [
      { t: 'a41c9e2 feat(billing): settle escrow holds when jobs end', c: 'dim' },
      { t: '7b02f1d fix(leads): funnel only moves forward', c: 'dim' },
      { t: 'c9d77a0 perf(web): prerender the shell, drop 63KB JS', c: 'dim' },
      { t: '1e5b8c3 feat(seo): JSON-LD at the edge', c: 'dim' },
    ],
  },
  {
    cmd: 'npm test -- ledger',
    out: [
      { t: '✓ holds credits while a job runs', c: 'ok' },
      { t: '✓ settles on success, refunds on failure', c: 'ok' },
      { t: '✓ never double-spends a hold', c: 'ok' },
      { t: 'Test Files  1 passed · Tests  3 passed', c: 'hi' },
    ],
  },
  {
    cmd: 'cat now.txt',
    out: [
      { t: 'Shipping VOCE and the AYR Dispensaries rebrand.' },
      { t: 'Open to full stack and AI engineering roles.', c: 'acc' },
    ],
  },
];

function run(raw: string): Out[] {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === 'help') return [{ t: 'whoami · ls ~/work · projects · contact · cv · clear', c: 'dim' }];
  if (cmd === 'cv') { window.open(profile.cv, '_blank'); return [{ t: 'opening cv.pdf…', c: 'dim' }]; }
  if (cmd === 'contact') return [{ t: profile.email, c: 'acc' }];
  if (cmd === 'projects') return [{ t: projects.map((p) => p.name).join(' · ') }];
  if (cmd === 'sudo hire-me') { window.location.href = `mailto:${profile.email}?subject=Let's talk`; return [{ t: 'permission granted ✓', c: 'ok' }]; }
  const scene = SCENES.find((s) => s.cmd === cmd);
  if (scene) return scene.out;
  return [{ t: `command not found: ${raw.trim()} (try help)`, c: 'err' }];
}

type Line = { id: number; node: ReactNode };
let uid = 0;
const Prompt = () => <span className="ps">taher ~ %</span>;
const outLine = (o: Out): Line => ({ id: uid++, node: <span className={o.c ?? 'out'}>{o.t}</span> });
const cmdLine = (c: string): Line => ({ id: uid++, node: <><Prompt /> <span className="cmd">{c}</span></> });

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState('');
  const [interactive, setInteractive] = useState(false);
  const [value, setValue] = useState('');
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const stop = useRef(false);

  // autoplay loop
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    let cancelled = false;
    (async () => {
      if (reduce) {
        setLines([cmdLine(SCENES[0].cmd), ...SCENES[0].out.map(outLine), cmdLine(SCENES[1].cmd), ...SCENES[1].out.map(outLine)]);
        return;
      }
      await sleep(900);
      for (let i = 0; !cancelled; i = (i + 1) % SCENES.length) {
        const s = SCENES[i];
        if (i === 0) setLines([]);
        for (let k = 1; k <= s.cmd.length; k++) {
          if (cancelled || stop.current) return;
          setTyping(s.cmd.slice(0, k));
          await sleep(45 + Math.random() * 65);
        }
        await sleep(300);
        if (cancelled || stop.current) return;
        setTyping('');
        setLines((l) => [...l, cmdLine(s.cmd)].slice(-14));
        for (const o of s.out) {
          await sleep(90);
          if (cancelled || stop.current) return;
          setLines((l) => [...l, outLine(o)].slice(-14));
        }
        await sleep(i === SCENES.length - 1 ? 3600 : 1700);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight, behavior: 'smooth' });
  }, [lines, typing]);

  const takeOver = () => {
    if (!interactive) {
      stop.current = true;
      setTyping('');
      setInteractive(true);
      setLines((l) => [...l, outLine({ t: 'autoplay paused · your turn, try help', c: 'acc' })]);
    }
    setTimeout(() => input.current?.focus({ preventScroll: true }), 0);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    if (value.trim().toLowerCase() === 'clear') setLines([]);
    else setLines((l) => [...l, cmdLine(value), ...run(value).map(outLine)]);
    setValue('');
  };

  return (
    <div className="term-win" onClick={takeOver}>
      <div className="term-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="t">taher@macbook — zsh</span>
        <span className="hint">{interactive ? 'interactive' : 'click to type'}</span>
      </div>
      <div className="term" ref={body}>
        {lines.map((l) => <div className="ln" key={l.id}>{l.node}</div>)}
        {interactive ? (
          <label className="term-input">
            <Prompt />
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal: type a command, for example help"
            />
          </label>
        ) : (
          <div className="ln"><Prompt /> <span className="cmd">{typing}</span><span className="caret" /></div>
        )}
      </div>
    </div>
  );
}
