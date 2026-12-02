'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Words drawn like an engineering drawing: the outline is traced by a pen,
 * the letters fill in, and a dimension line measures the word. Then the
 * drawing erases and the next word is plotted. Hovering lights up the
 * blueprint grid around the cursor.
 */
const FONT = 80; // drawing units; the SVG scales to fit its container

export default function BlueprintWords({ words, hold = 2600 }: { words: string[]; hold?: number }) {
  const measureRef = useRef<SVGTextElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [widths, setWidths] = useState<number[]>([]);
  const [phase, setPhase] = useState<'draw' | 'erase'>('draw');
  const [reduce, setReduce] = useState(false);

  // Measure every word once (fonts loaded) so the dimension line is exact.
  useLayoutEffect(() => {
    const t = measureRef.current;
    if (!t) return;
    const measure = () => {
      setWidths(
        words.map((w) => {
          t.textContent = w;
          return t.getComputedTextLength();
        }),
      );
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [words]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (phase === 'draw') {
      const t = setTimeout(() => setPhase('erase'), hold + 1600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setIndex((i) => (i + 1) % words.length);
      setPhase('draw');
    }, 700);
    return () => clearTimeout(t);
  }, [phase, hold, words.length]);

  const maxW = widths.length ? Math.max(...widths) : FONT * 12;
  const w = widths[index] ?? maxW * 0.6;
  const H = FONT * 1.85;
  const baseline = FONT * 0.95;
  const dimY = FONT * 1.38;

  const onMove = (e: React.PointerEvent) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${e.clientX - r.left}px`);
    el.style.setProperty('--gy', `${e.clientY - r.top}px`);
  };

  return (
    <div ref={wrapRef} onPointerMove={onMove} className="blueprint group relative w-full">
      <svg
        viewBox={`-4 0 ${maxW + 8} ${H}`}
        className="relative block w-full h-auto overflow-visible"
        role="img"
        aria-label={words[index]}
      >
        <defs>
          <linearGradient id="bp-fill" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>

        {/* hidden text used for measuring */}
        <text ref={measureRef} x="0" y={baseline} fontSize={FONT} fontWeight={800} className="font-sans" visibility="hidden" />

        <text
          key={`${index}-${phase}`}
          x="0"
          y={baseline}
          fontSize={FONT}
          fontWeight={800}
          className={`font-sans bp-word ${reduce ? 'bp-static' : phase === 'draw' ? 'bp-draw' : 'bp-erase'}`}
          fill="url(#bp-fill)"
          stroke="var(--accent)"
          strokeWidth={1.4}
        >
          {words[index]}
        </text>

        {/* dimension line: extension marks, arrows and the measured length */}
        <g
          key={`dim-${index}-${phase}`}
          className={reduce ? '' : phase === 'draw' ? 'bp-dim-in' : 'bp-dim-out'}
          stroke="var(--muted)"
          strokeWidth={1.2}
          fill="var(--muted)"
          style={{ transformOrigin: `${w / 2}px ${dimY}px` }}
        >
          <line x1={0} y1={dimY - 14} x2={0} y2={dimY + 8} />
          <line x1={w} y1={dimY - 14} x2={w} y2={dimY + 8} />
          <line x1={8} y1={dimY} x2={w - 8} y2={dimY} />
          <path d={`M0 ${dimY} l10 -4 v8 z`} stroke="none" />
          <path d={`M${w} ${dimY} l-10 -4 v8 z`} stroke="none" />
          <text
            x={w / 2}
            y={dimY + 22}
            fontSize={15}
            textAnchor="middle"
            stroke="none"
            className="font-mono"
          >
            {`${words[index].replace(/\s/g, '').length} chars · ${String(index + 1).padStart(2, '0')}/${String(words.length).padStart(2, '0')}`}
          </text>
        </g>
      </svg>
    </div>
  );
}
