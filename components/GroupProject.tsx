'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Users } from 'lucide-react';
import { GROUP_PROJECT as G } from '@/data/projects';
import Reveal, { SectionHeading } from './Reveal';
import { GithubIcon } from './Icons';

export default function GroupProject() {
  const reduce = useReducedMotion();
  return (
    <section id="team" className="px-5 py-24 sm:py-32 bg-bg-alt border-y border-line">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Team project"
          title={
            <>
              Working in a <span className="text-gradient">team</span>
            </>
          }
          intro="A team project for the IIT Madras Software Engineering course. Below is the part I worked on, taken from my own commits."
        />

        <div className="grid lg:grid-cols-5 gap-6">
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-3xl border border-line bg-card p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-mono text-accent">
                <Users className="w-4 h-4" />
                {G.course}
              </div>
              <h3 className="mt-4 text-2xl font-bold tracking-tight">{G.title}</h3>
              <p className="mt-3 text-muted leading-relaxed">{G.summary}</p>
              <p className="mt-6 text-xs font-mono uppercase tracking-widest text-muted">My role</p>
              <p className="mt-1 text-lg font-semibold">{G.role}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {G.stack.map((t) => (
                  <li key={t} className="px-2.5 py-1 rounded-md text-[11px] font-mono border border-line bg-bg-alt text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={G.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono border border-line hover:border-accent/60 hover:text-accent transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                Team repository
              </a>
            </div>
          </Reveal>

          <ol className="lg:col-span-3 relative space-y-4 pl-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-line">
            {G.contributions.map((c, i) => (
              <motion.li
                key={c.title}
                initial={reduce ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span className="absolute -left-6 top-5 w-[15px] h-[15px] rounded-full border-2 border-accent bg-bg" />
                <div className="rounded-2xl border border-line bg-card p-5 hover:border-accent/40 transition-colors">
                  <h4 className="font-semibold">{c.title}</h4>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">{c.detail}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
