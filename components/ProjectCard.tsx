'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import { GithubIcon } from './Icons';
import { ACCENT } from './ArchitectureDiagram';

// Card shows only the essentials; "What I built" opens the full write-up.
export default function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const reduce = useReducedMotion();
  const a = ACCENT[project.accent];

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full flex flex-col rounded-2xl border border-line bg-card p-6 hover:border-accent/40 transition-colors"
    >
      <p className={`text-xs font-mono ${a.text}`}>{project.category}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-2 text-muted">{project.tagline}</p>

      <div className="mt-auto pt-6 flex items-center justify-between gap-3">
        <button
          onClick={() => onOpen(project)}
          className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold hover:text-accent transition-colors"
        >
          What I built
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on GitHub`}
          className="w-9 h-9 grid place-items-center rounded-full border border-line hover:border-accent/60 hover:text-accent transition-colors"
        >
          <GithubIcon className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}
