'use client';

import { useEffect, useRef, useState } from 'react';

const GLYPHS = '01<>/\\=+-*#ΣΔ∅⌀±°';

/**
 * Text that "decodes" from random drafting symbols into the real label the
 * first time it scrolls into view. Re-runs on hover.
 */
export default function DecodeText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState(text);
  const run = useRef<() => void>(() => {});

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let raf = 0;
    const total = text.length * 2 + 10;

    const step = () => {
      frame++;
      const revealed = Math.max(0, Math.floor((frame - 6) / 2));
      setOut(
        text
          .split('')
          .map((ch, i) => (ch === ' ' || i < revealed ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(''),
      );
      if (frame < total) raf = requestAnimationFrame(step);
      else setOut(text);
    };
    run.current = () => {
      cancelAnimationFrame(raf);
      frame = 0;
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          run.current();
          io.disconnect();
        }
      },
      { rootMargin: '-40px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <span ref={ref} className={className} onMouseEnter={() => run.current()} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
