'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText } from 'lucide-react';
import { GithubIcon } from './Icons';
import HeroCanvas from './HeroCanvas';

const ROLES = ['Computer vision', 'Full-stack web apps', 'Machine learning', 'Data analytics'];

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.7, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden px-5 pt-24 pb-16">
      <HeroCanvas />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[720px] rounded-full bg-accent/10 blur-[140px] pointer-events-none" />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.p {...item(0)} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-line bg-card/70 backdrop-blur text-xs font-mono text-muted mb-7">
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
          </span>
          IIT Madras BS Data Science · Mechanical Engineering
        </motion.p>

        <motion.h1 {...item(1)} className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight leading-[0.95]">
          Yaswanth
          <br />
          <span className="text-gradient">Vaddi</span>
        </motion.h1>

        <motion.p {...item(2)} className="mt-7 max-w-2xl text-lg sm:text-xl text-muted leading-relaxed">
          I build software that measures and predicts things: motion-tracking rehab games driven by a
          webcam or Kinect, Flask and Vue web apps, and forecasting models for real business data.
        </motion.p>

        <motion.ul {...item(3)} className="mt-6 flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <li key={r} className="px-3 py-1 rounded-full text-xs font-mono border border-line bg-card/60 text-muted">
              {r}
            </li>
          ))}
        </motion.ul>

        <motion.div {...item(4)} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-accent to-accent-2 shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:-translate-y-0.5 transition-all"
          >
            See my work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#resume"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border border-line bg-card/70 hover:border-accent/60 transition-colors"
          >
            <FileText className="w-4 h-4 text-accent" />
            Resume
          </a>
          <a
            href="https://github.com/23f3002138"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="w-11 h-11 grid place-items-center rounded-full border border-line bg-card/70 hover:border-accent/60 hover:text-accent transition-colors"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
        </motion.div>

        <motion.dl {...item(5)} className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
          {[
            ['6', 'Projects'],
            ['27', 'Rehab games'],
            ['146', 'API test cases'],
            ['0.27', 'Kaggle score'],
          ].map(([v, l]) => (
            <div key={l} className="p-4 rounded-2xl border border-line bg-card/60 backdrop-blur">
              <dt className="sr-only">{l}</dt>
              <dd className="text-2xl sm:text-3xl font-bold font-mono text-gradient">{v}</dd>
              <dd className="text-xs text-muted mt-1 font-mono uppercase tracking-wider">{l}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="hidden sm:grid absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 place-items-center rounded-full border border-line text-muted hover:text-accent animate-bounce"
      >
        <ArrowDown className="w-4 h-4" />
      </a>
    </section>
  );
}
