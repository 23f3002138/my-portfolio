'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PROJECTS, SKILLS, GROUP_PROJECT } from '@/data/projects';
import { MILESTONES } from '@/data/achievements';
import { SectionHeading } from './Reveal';

type Line = { kind: 'cmd' | 'out' | 'err' | 'dim'; text: ReactNode };

const PROMPT = 'yaswanth@portfolio:~$';
const EMAIL = '23f3002138@ds.study.iitm.ac.in';

// Commands answer from the same data the rest of the page uses.
function run(cmdRaw: string): Line[] | 'clear' {
  const cmd = cmdRaw.trim().toLowerCase();
  const out = (t: ReactNode): Line => ({ kind: 'out', text: t });
  switch (cmd) {
    case '':
      return [];
    case 'help':
      return [
        out('available commands:'),
        ...[
          ['whoami', 'who I am'],
          ['education', 'degrees'],
          ['projects', 'what I have built'],
          ['team', 'my part in the team project'],
          ['skills', 'tools I use'],
          ['contact', 'how to reach me'],
          ['quote', 'what keeps me going'],
          ['clear', 'clear the screen'],
        ].map(([c, d]) => out(`  ${c.padEnd(11)} ${d}`)),
      ];
    case 'whoami':
      return [out('Yaswanth Vaddi — data science graduate (IIT Madras) and final-year mechanical engineering student (JNTU Hyderabad).')];
    case 'education':
    case 'cat education.txt':
      return MILESTONES.map((m) => out(`  ${m.date.padEnd(12)} ${m.title}, ${m.org}`));
    case 'projects':
    case 'ls projects':
    case 'ls projects/':
      return PROJECTS.map((p) => out(`  ${(p.demo ? '● live ' : '○ code ')} ${p.title}`)).concat([
        { kind: 'dim', text: '  ● has a live demo · ○ source on GitHub' },
      ]);
    case 'team':
      return [out(`  ${GROUP_PROJECT.title}`), out(`  role: ${GROUP_PROJECT.role}`)];
    case 'skills':
      return SKILLS.map((g) => out(`  ${g.group.padEnd(16)} ${g.items.slice(0, 5).join(', ')}`));
    case 'contact':
      return [out(`  email   ${EMAIL}`), out('  github  github.com/23f3002138')];
    case 'quote':
      return [out('  "There is no substitute for hard work." — Thomas A. Edison')];
    case 'sudo hire-me':
    case 'sudo hire yaswanth':
      return [out('  [sudo] access granted. Let\'s talk: ' + EMAIL)];
    case 'clear':
      return 'clear';
    default:
      return [{ kind: 'err', text: `command not found: ${cmdRaw.trim()}. Type 'help'.` }];
  }
}

const INTRO = ['whoami', 'cat education.txt', 'ls projects/'];

export default function TerminalSection() {
  const [lines, setLines] = useState<Line[]>([{ kind: 'dim', text: 'Last login: today on ttys001' }]);
  const [typing, setTyping] = useState('');
  const [ready, setReady] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const started = useRef(false);

  // Type the intro commands once, when the terminal scrolls into view.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const play = async () => {
      for (const c of INTRO) {
        if (reduce) {
          setLines((l) => [...l, { kind: 'cmd', text: c }, ...(run(c) as Line[])]);
          continue;
        }
        for (let i = 1; i <= c.length; i++) {
          if (cancelled) return;
          setTyping(c.slice(0, i));
          await sleep(45 + Math.random() * 60);
        }
        await sleep(250);
        if (cancelled) return;
        setTyping('');
        setLines((l) => [...l, { kind: 'cmd', text: c }, ...(run(c) as Line[])]);
        await sleep(500);
      }
      if (!cancelled) {
        setLines((l) => [...l, { kind: 'dim', text: "Your turn — type 'help' and press Enter." }]);
        setReady(true);
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          play();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  // Keep the newest line in view.
  useEffect(() => {
    const body = boxRef.current?.querySelector('[data-body]');
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines, typing]);

  const submit = () => {
    const result = run(input);
    if (input.trim()) setHistory((h) => [input, ...h].slice(0, 30));
    setHIndex(-1);
    if (result === 'clear') setLines([]);
    else setLines((l) => [...l, { kind: 'cmd', text: input }, ...result]);
    setInput('');
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submit();
    else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const i = Math.min(hIndex + 1, history.length - 1);
      if (history[i] !== undefined) {
        setHIndex(i);
        setInput(history[i]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const i = hIndex - 1;
      setHIndex(Math.max(i, -1));
      setInput(i >= 0 ? history[i] : '');
    }
  };

  const color = (k: Line['kind']) =>
    k === 'err' ? 'text-[#ff8a7a]' : k === 'dim' ? 'text-[var(--term-fg)]/50' : 'text-[var(--term-fg)]';

  return (
    <section id="terminal" className="px-5 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Terminal"
          title="Prefer the command line?"
          intro="The same information, the way I like working with it. Try a few commands."
        />

        <div
          ref={boxRef}
          onClick={() => inputRef.current?.focus()}
          className="relative overflow-hidden rounded-2xl border border-line shadow-2xl shadow-black/20 bg-[var(--term-bg)] font-mono text-[13px] sm:text-sm"
        >
          {/* scanlines */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background:repeating-linear-gradient(0deg,#fff_0,#fff_1px,transparent_1px,transparent_3px)]" />

          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-xs text-[var(--term-fg)]/50">yaswanth — zsh — 80×24</span>
          </div>

          <div data-body className="relative h-[340px] sm:h-[380px] overflow-y-auto px-4 sm:px-5 py-4 leading-relaxed">
            {lines.map((l, i) =>
              l.kind === 'cmd' ? (
                <div key={i} className="whitespace-pre-wrap break-words">
                  <span className="text-[var(--term-green)]">{PROMPT}</span>{' '}
                  <span className="text-[var(--term-fg)]">{l.text}</span>
                </div>
              ) : (
                <div key={i} className={`whitespace-pre-wrap break-words ${color(l.kind)}`}>
                  {l.text}
                </div>
              ),
            )}

            <div className="flex items-center whitespace-pre">
              <span className="text-[var(--term-green)]">{PROMPT}</span>
              <span className="text-[var(--term-fg)]">&nbsp;{ready ? input : typing}</span>
              <span className="inline-block w-[0.6em] h-[1.1em] ml-[1px] bg-[var(--term-green)] animate-[blink_1s_steps(1)_infinite]" />
              {ready && (
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKey}
                  aria-label="Terminal command"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="absolute opacity-0 w-px h-px"
                />
              )}
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {['help', 'projects', 'skills', 'contact', 'sudo hire-me'].map((c) => (
            <button
              key={c}
              disabled={!ready}
              onClick={() => {
                const result = run(c);
                if (result !== 'clear') setLines((l) => [...l, { kind: 'cmd', text: c }, ...result]);
              }}
              className="px-3 py-1.5 rounded-full text-xs font-mono border border-line text-muted hover:text-fg hover:border-accent/60 transition-colors disabled:opacity-40"
            >
              $ {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
