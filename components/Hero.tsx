'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import { GithubIcon } from './Icons';
import HeroCanvas from './HeroCanvas';

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 80]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden px-5 pt-24 pb-16">
      <HeroCanvas />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.p {...item(0)} className="font-mono text-sm text-muted mb-5">
          Hi, I&apos;m
        </motion.p>

        <motion.h1 {...item(1)} className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.02]">
          Yaswanth Vaddi
        </motion.h1>

        <motion.p {...item(2)} className="mt-6 max-w-2xl text-lg sm:text-xl text-muted leading-relaxed">
          I completed a BSc in Programming and Data Science at IIT Madras and am in the final year of a
          B.Tech in Mechanical Engineering at JNTU Hyderabad. I like building practical software and
          working with data, and I&apos;m looking for a place to learn and contribute.
        </motion.p>

        <motion.figure {...item(3)} className="mt-10 max-w-xl border-l-2 border-accent pl-5">
          <blockquote className="text-lg sm:text-xl italic">&ldquo;There is no substitute for hard work.&rdquo;</blockquote>
          <figcaption className="mt-2 text-sm text-muted font-mono">Thomas A. Edison</figcaption>
        </motion.figure>

        <motion.div {...item(4)} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white bg-accent hover:opacity-90 transition-opacity"
          >
            Projects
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
      </motion.div>
    </section>
  );
}
