'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import { GithubIcon } from './Icons';
import HeroCanvas from './HeroCanvas';
import BlueprintWords from './BlueprintWords';

const WORDS = ['Mechanical Engineering', 'Data Science', 'Full-Stack Apps', 'Machine Learning', 'Computer Vision'];
const EASE = [0.22, 1, 0.36, 1] as const;

// Buttons lean gently toward the cursor.
function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

function RevealName({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <span aria-label={text} className="inline-block">
      {text.split('').map((ch, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.08em]">
          <motion.span
            className="inline-block text-gradient"
            style={{ backgroundSize: `${text.length * 100}% 100%`, backgroundPosition: `${(i / (text.length - 1)) * 100}% 0` }}
            initial={reduce ? false : { y: '110%', rotate: 8 }}
            animate={{ y: '0%', rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.15 + i * 0.045, ease: EASE }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 80]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const item = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: EASE },
  });

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden px-5 pt-24 pb-16">
      <HeroCanvas />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.p {...item(0)} className="font-mono text-sm text-muted mb-4">
          Hi, I&apos;m
        </motion.p>

        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[1.02]">
          <RevealName text="Yaswanth Vaddi" />
        </h1>

        <motion.div
          className="mt-6 h-[2px] w-full max-w-md origin-left bg-gradient-to-r from-accent to-accent-2"
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: EASE }}
        />

        <motion.div {...item(1)} className="mt-6 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-1">I work on</p>
          <BlueprintWords words={WORDS} />
        </motion.div>

        <motion.p {...item(1.1)} className="mt-6 max-w-2xl text-lg sm:text-xl text-muted leading-relaxed">
          I completed a BSc in Programming and Data Science at IIT Madras and am in the final year of a
          B.Tech in Mechanical Engineering at JNTU Hyderabad. I like building practical software and
          working with data, and I&apos;m looking for a place to learn and contribute.
        </motion.p>

        <motion.figure {...item(1.2)} className="mt-8 max-w-xl border-l-2 border-accent pl-5">
          <blockquote className="text-lg sm:text-xl italic">&ldquo;There is no substitute for hard work.&rdquo;</blockquote>
          <figcaption className="mt-2 text-sm text-muted font-mono">Thomas A. Edison</figcaption>
        </motion.figure>

        <motion.div {...item(1.3)} className="mt-10 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white bg-accent hover:opacity-90 transition-opacity"
            >
              Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#resume"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border border-line bg-card/70 hover:border-accent/60 transition-colors"
            >
              <FileText className="w-4 h-4 text-accent" />
              Resume
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="https://github.com/23f3002138"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-11 h-11 grid place-items-center rounded-full border border-line bg-card/70 hover:border-accent/60 hover:text-accent transition-colors"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}
