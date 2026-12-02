'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { SKILLS } from '@/data/projects';
import { SectionHeading } from './Reveal';

// Skills & stack section (only tools used in the projects above).
export default function About() {
  const reduce = useReducedMotion();
  return (
    <section id="skills" className="px-5 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Skills & stack"
          title={
            <>
              Tools I <span className="text-gradient">use</span>
            </>
          }
          intro="Everything here appears in at least one of the projects on this page."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((g, gi) => (
            <motion.div
              key={g.group}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: gi * 0.06 }}
              className="rounded-3xl border border-line bg-card p-6"
            >
              <h3 className="text-xs font-mono uppercase tracking-widest text-accent">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.06 + i * 0.03 }}
                    className="px-3 py-1.5 rounded-full text-sm border border-line bg-bg-alt hover:border-accent/60 hover:text-accent transition-colors"
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
