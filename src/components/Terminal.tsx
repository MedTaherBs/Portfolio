import { useEffect, useRef, useState, type ReactNode } from 'react';
import { products, profile, projects } from '../data';

type Line = { id: number; node: ReactNode };

const Prompt = () => <span className="ps">~ $</span>;

let uid = 0;
const line = (node: ReactNode): Line => ({ id: uid++, node });
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

function run(raw: string): ReactNode[] {
  const cmd = raw.trim().toLowerCase();
  const out = (s: ReactNode, cls = 'out') => <span className={cls}>{s}</span>;
  switch (cmd) {
    case '':
      return [];
    case 'help':
      return [
        out('whoami · ls work · projects · contact · cv · clear', 'dim'),
      ];
    case 'whoami':
      return [out(<><span className="hl">taher</span>, full stack engineer, Tunis</>)];
    case 'ls work':
    case 'ls ~/work':
    case 'work':
      return products.map((p) => out(<><span className="hl">{p.domain.padEnd(16)}</span><span className="dim">{p.name}</span></>));
    case 'projects':
    case 'ls projects':
      return [out(projects.map((p) => p.name).join('  '), 'out')];
    case 'contact':
      return [out(<a className="hl" href={`mailto:${profile.email}`}>{profile.email}</a>)];
    case 'cv':
      window.open(profile.cv, '_blank');
      return [out('opening cv.pdf…', 'dim')];
    case 'sudo hire-me':
      window.location.href = `mailto:${profile.email}?subject=Let's talk`;
      return [out('permission granted. opening your mail app…', 'hl')];
    default:
      return [out(<>command not found: {raw.trim()} (try <span className="hl">help</span>)</>, 'err')];
  }
}

const SCROLL_TO: Record<string, string> = { work: 'work', 'ls work': 'work', 'ls ~/work': 'work', projects: 'projects', 'ls projects': 'projects', contact: 'contact' };
const BOOT = ['whoami', 'ls ~/work'];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState('');
  const [booting, setBooting] = useState(true);
  const [value, setValue] = useState('');
  const [hist, setHist] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const push = (cmd: string, scroll = false) => {
    if (cmd.trim().toLowerCase() === 'clear') return setLines([]);
    const result = run(cmd);
    setLines((l) => [...l, line(<><Prompt /> <span className="cmd">{cmd}</span></>), ...result.map((n) => line(n))]);
    const target = SCROLL_TO[cmd.trim().toLowerCase()];
    if (scroll && target) setTimeout(() => go(target), 400);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLines([]);
      BOOT.forEach((c) => push(c));
      setBooting(false);
      return;
    }
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await sleep(700);
      for (const c of BOOT) {
        for (let i = 1; i <= c.length; i++) {
          if (cancelled) return;
          setTyping(c.slice(0, i));
          await sleep(60 + Math.random() * 70);
        }
        await sleep(250);
        if (cancelled) return;
        setTyping('');
        push(c);
        await sleep(650);
      }
      if (!cancelled) setBooting(false);
    })();
    return () => { cancelled = true; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines, typing]);

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      push(value, true);
      if (value.trim()) setHist((h) => [value, ...h]);
      setValue('');
      setHIdx(-1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const i = Math.min(hIdx + 1, hist.length - 1);
      if (hist[i] !== undefined) { setHIdx(i); setValue(hist[i]); }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const i = hIdx - 1;
      setHIdx(Math.max(i, -1));
      setValue(i < 0 ? '' : hist[i]);
    }
  };

  return (
    <div className="term-win">
      <div className="term-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="t">taher — zsh</span>
      </div>
      <div className="term" ref={body} onClick={() => input.current?.focus({ preventScroll: true })}>
        {lines.map((l) => <div className="ln" key={l.id}>{l.node}</div>)}
        {booting ? (
          <div className="ln"><Prompt /> <span className="cmd">{typing}</span><span className="caret" /></div>
        ) : (
          <label className="term-input">
            <Prompt />
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              placeholder="type help"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal: type a command, for example help"
            />
          </label>
        )}
      </div>
    </div>
  );
}
