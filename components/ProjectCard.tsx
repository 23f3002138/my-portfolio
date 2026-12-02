'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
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
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--gx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--gy", `${e.clientY - r.top}px`); }}
      className="bp-card group h-full flex flex-col rounded-2xl border border-line bg-card p-6 hover:border-accent/40 transition-colors"
    >
      <p className={`text-xs font-mono ${a.text}`}>{project.category}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-2 text-muted">{project.tagline}</p>

      <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onOpen(project)}
          className="group/btn inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold hover:text-accent transition-colors"
        >
          What I built
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
        <div className="flex items-center gap-2">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2 rounded-full text-xs font-semibold text-white bg-accent hover:opacity-90 transition-opacity"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live demo
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono border border-line hover:border-accent/60 hover:text-accent transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            {project.githubLabel ?? 'GitHub'}
          </a>
        </div>
      </div>
    </motion.div>
  );
}
