import { useEffect, useRef, useState, type ReactNode } from 'react';
import { products, profile, projects, skills } from '../data';

type Line = { id: number; node: ReactNode };

const Prompt = () => (
  <span className="ps">
    taher@<em>workstation</em>:~$
  </span>
);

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
        out('commands:', 'dim'),
        out(<>  <span className="hl">whoami</span>     who I am</>),
        out(<>  <span className="hl">work</span>       what I am shipping now</>),
        out(<>  <span className="hl">stack</span>      tools I use every day</>),
        out(<>  <span className="hl">projects</span>   side projects and internships</>),
        out(<>  <span className="hl">contact</span>    how to reach me</>),
        out(<>  <span className="hl">cv</span>         open my CV (PDF)</>),
        out(<>  <span className="hl">clear</span>      clear the screen</>),
      ];
    case 'whoami':
      return [
        out(<><span className="cmd">{profile.name}</span> · {profile.role}</>),
        out(`${profile.focus}. ${profile.location}.`),
        out('Founding engineer on SDRCloud; also shipping VOCE and the Ayr Wellness rebrand.', 'dim'),
      ];
    case 'work':
    case 'git log':
      return [
        ...products.map((p) =>
          out(
            <>
              <span className="hl">{p.commits} commits</span>  <span className="cmd">{p.name}</span> <span className="dim">· {p.dates.replace('since ', '')}</span>
            </>,
          ),
        ),
        out('1,350+ commits in 2026. Scrolling to the details…', 'dim'),
      ];
    case 'stack':
    case 'skills':
      return Object.entries(skills).map(([k, v]) =>
        out(<><span className="hl">{k.padEnd(13)}</span>{v.slice(0, 5).join(', ')}</>),
      );
    case 'projects':
      return projects.map((p) => out(<><span className="hl">{p.year}</span>  <span className="cmd">{p.name}</span> <span className="dim">· {p.stack.slice(0, 3).join(', ')}</span></>));
    case 'contact':
      return [
        out(<>email     <a className="hl" href={`mailto:${profile.email}`}>{profile.email}</a></>),
        out(<>github    <a className="hl" href={profile.github} target="_blank" rel="noreferrer">github.com/MedTaherBs</a></>),
        out(<>linkedin  <a className="hl" href={profile.linkedin} target="_blank" rel="noreferrer">in/med-taher-ben-slama</a></>),
      ];
    case 'cv':
      window.open(profile.cv, '_blank');
      return [out('Opening CV in a new tab.', 'dim')];
    case 'sudo hire-me':
    case 'sudo hire taher':
      window.location.href = `mailto:${profile.email}?subject=Let's talk`;
      return [out('[sudo] permission granted. Opening your mail client.', 'hl')];
    case 'ls':
      return [out('work/  systems/  projects/  contact/  cv.pdf  taher.jpg')];
    case 'rm -rf /':
    case 'sudo rm -rf /':
      return [out('Nice try. Every destructive command here goes through a guard hook.', 'err')];
    default:
      return [out(<>command not found: {raw.trim()}. Type <span className="hl">help</span>.</>, 'err')];
  }
}

const SCROLL_TO: Record<string, string> = { work: 'work', 'git log': 'work', projects: 'projects', contact: 'contact', stack: 'about', skills: 'about' };

const BOOT = ['whoami', 'work', 'help'];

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
    if (cmd.trim().toLowerCase() === 'clear') {
      setLines([]);
      return;
    }
    const result = run(cmd);
    setLines((l) => [
      ...l,
      line(<><Prompt /> <span className="cmd">{cmd}</span></>),
      ...result.map((n) => line(n)),
    ]);
    const target = SCROLL_TO[cmd.trim().toLowerCase()];
    if (scroll && target) setTimeout(() => go(target), 450);
  };

  // boot sequence: type a few commands like a person would
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      BOOT.forEach((c) => push(c));
      setBooting(false);
      return;
    }
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await sleep(500);
      for (const c of BOOT) {
        for (let i = 1; i <= c.length; i++) {
          if (cancelled) return;
          setTyping(c.slice(0, i));
          await sleep(55 + Math.random() * 60);
        }
        await sleep(260);
        if (cancelled) return;
        setTyping('');
        push(c);
        await sleep(700);
      }
      if (!cancelled) setBooting(false);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="win" data-cursor-target="terminal">
      <div className="win-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="grow">zsh — taher@workstation</span>
        <span>try: help</span>
      </div>
      <div className="win-body term" ref={body} onClick={() => input.current?.focus({ preventScroll: true })}>
        {lines.map((l) => (
          <div className="ln" key={l.id}>{l.node}</div>
        ))}
        {booting ? (
          <div className="ln"><Prompt /> <span className="cmd">{typing}</span><span className="caret" /></div>
        ) : (
          <label className="term-input">
            <Prompt />
            <span className="sr-only">Terminal command</span>
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Type a command, for example help"
            />
          </label>
        )}
      </div>
    </div>
  );
}
