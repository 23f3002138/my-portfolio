'use client';

import { useEffect, useRef } from 'react';

/**
 * Words drawn with thousands of small particles. Every few seconds the
 * particles scatter and flow into the next word. Moving the pointer over the
 * text stirs the particles into a swirl that settles back when it leaves.
 * Colours come from the theme's --accent / --accent-2 variables.
 */
export default function ParticleWords({ words, interval = 3200 }: { words: string[]; interval?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const off = document.createElement('canvas');
    const octx = off.getContext('2d', { willReadFrequently: true })!;

    type P = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; on: boolean; mix: number; size: number };
    const parts: P[] = [];
    let w = 0;
    let h = 0;
    let fontSize = 48;
    let step = 4;
    let wordIndex = 0;
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const colors = () => {
      const cs = getComputedStyle(document.documentElement);
      const hex = (v: string, f: string) => {
        const n = parseInt((cs.getPropertyValue(v).trim() || f).replace('#', ''), 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      };
      return [hex('--accent', '#22d3ee'), hex('--accent-2', '#818cf8')];
    };
    let [c1, c2] = colors();

    // Sample the pixels of a word into target points.
    const targets = (word: string) => {
      const fam = getComputedStyle(document.body).fontFamily;
      octx.clearRect(0, 0, w, h);
      octx.fillStyle = '#000';
      octx.textBaseline = 'middle';
      octx.font = `800 ${fontSize}px ${fam}`;
      octx.fillText(word, 0, h / 2);
      const data = octx.getImageData(0, 0, w, h).data;
      const pts: [number, number][] = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (data[(y * w + x) * 4 + 3] > 128) pts.push([x, y]);
        }
      }
      return pts;
    };

    const fit = () => {
      w = Math.max(1, Math.floor(wrap.clientWidth));
      fontSize = Math.min(72, Math.max(30, w / 9.5));
      // Make the longest word fit the width.
      const fam = getComputedStyle(document.body).fontFamily;
      octx.font = `800 ${fontSize}px ${fam}`;
      const longest = Math.max(...words.map((wd) => octx.measureText(wd).width));
      if (longest > w * 0.98) fontSize *= (w * 0.98) / longest;
      h = Math.ceil(fontSize * 1.35);
      step = 3;
      off.width = w;
      off.height = h;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const assign = (word: string, burst: boolean) => {
      const pts = targets(word);
      // Shuffle so particles travel to new places instead of sliding sideways.
      for (let i = pts.length - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0;
        [pts[i], pts[j]] = [pts[j], pts[i]];
      }
      while (parts.length < pts.length) {
        parts.push({
          x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0, tx: 0, ty: 0,
          on: false, mix: Math.random(), size: 1.4 + Math.random() * 1.1,
        });
      }
      parts.forEach((p, i) => {
        if (i < pts.length) {
          p.tx = pts[i][0];
          p.ty = pts[i][1];
          p.on = true;
        } else {
          p.on = false;
          p.tx = p.x + (Math.random() - 0.5) * 80;
          p.ty = h + 20;
        }
        if (burst) {
          const a = Math.random() * Math.PI * 2;
          const s = 2 + Math.random() * 5;
          p.vx += Math.cos(a) * s;
          p.vy += Math.sin(a) * s;
        }
      });
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      const fam = getComputedStyle(document.body).fontFamily;
      const g = ctx.createLinearGradient(0, 0, w * 0.7, 0);
      g.addColorStop(0, `rgb(${c1.join(',')})`);
      g.addColorStop(1, `rgb(${c2.join(',')})`);
      ctx.fillStyle = g;
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${fontSize}px ${fam}`;
      ctx.fillText(words[wordIndex], 0, h / 2);
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const R = fontSize * 1.1;
      for (const p of parts) {
        // Spring toward the target.
        let ax = (p.tx - p.x) * 0.045;
        let ay = (p.ty - p.y) * 0.045;
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) * 2.4;
            // Swirl: mostly tangential, a little outward.
            ax += (-dy / d) * f + (dx / d) * f * 0.35;
            ay += (dx / d) * f + (dy / d) * f * 0.35;
          }
        }
        p.vx = (p.vx + ax) * 0.84;
        p.vy = (p.vy + ay) * 0.84;
        p.x += p.vx;
        p.y += p.vy;

        if (!p.on && p.y > h + 10) continue;
        const m = Math.min(1, Math.max(0, p.x / w + (p.mix - 0.5) * 0.5));
        const r = Math.round(c1[0] + (c2[0] - c1[0]) * m);
        const g = Math.round(c1[1] + (c2[1] - c1[1]) * m);
        const b = Math.round(c1[2] + (c2[2] - c1[2]) * m);
        const speed = Math.min(1, Math.hypot(p.vx, p.vy) / 6);
        ctx.fillStyle = `rgba(${r},${g},${b},${p.on ? 0.95 : 0.35})`;
        const s = p.size * (1 + speed * 0.8);
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }
      if (visible) raf = requestAnimationFrame(tick);
    };

    fit();
    if (reduce) {
      drawStatic();
    } else {
      assign(words[0], false);
      // Start scattered so the first word assembles on load.
      parts.forEach((p) => {
        p.x = Math.random() * w;
        p.y = Math.random() * h * 3 - h;
      });
      raf = requestAnimationFrame(tick);
    }

    const timer = window.setInterval(() => {
      if (!visible) return;
      wordIndex = (wordIndex + 1) % words.length;
      if (reduce) drawStatic();
      else assign(words[wordIndex], true);
    }, interval);

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onMove = (e: PointerEvent) => {
      local(e);
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerup', onLeave);

    const ro = new ResizeObserver(() => {
      const before = w;
      fit();
      if (Math.abs(before - w) > 2) {
        if (reduce) drawStatic();
        else assign(words[wordIndex], false);
      }
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduce) raf = requestAnimationFrame(tick);
    });
    io.observe(canvas);

    // Recolour when the theme toggles.
    const mo = new MutationObserver(() => {
      [c1, c2] = colors();
      if (reduce) drawStatic();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerup', onLeave);
    };
  }, [words, interval]);

  return (
    <div ref={wrapRef} className="w-full">
      <canvas ref={canvasRef} className="block w-full touch-pan-y cursor-crosshair" aria-hidden="true" />
      <span className="sr-only">{words.join(', ')}</span>
    </div>
  );
}
