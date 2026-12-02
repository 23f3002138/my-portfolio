'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import DecodeText from './DecodeText';

// Fades and lifts its children into view once, as they scroll in.
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <div className="max-w-2xl mb-12">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent mb-3"><DecodeText text={eyebrow} /></p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-muted text-base sm:text-lg leading-relaxed">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
