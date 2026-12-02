'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import { GithubIcon } from './Icons';
import { ACCENT } from './ArchitectureDiagram';

export default function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const a = ACCENT[project.accent];

  // Gentle 3D tilt + cursor spotlight
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [4, -4]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-4, 4]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    mx.set(x);
    my.set(y);
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className={index === 0 ? 'md:col-span-2' : ''}
    >
      <motion.div
        ref={ref}
        onMouseMove={reduce ? undefined : onMove}
        onMouseLeave={onLeave}
        style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
        className="spotlight group h-full flex flex-col rounded-3xl border border-line bg-card p-6 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-accent/5 hover:border-accent/40 transition-[border-color,box-shadow] duration-300"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <span className={`inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full border ${a.soft} ${a.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${a.dot}`} />
            {project.category}
          </span>
          {project.highlight && (
            <span className="text-right">
              <span className={`block text-2xl font-bold font-mono leading-none ${a.text}`}>{project.highlight.value}</span>
              <span className="text-[11px] text-muted font-mono">{project.highlight.label}</span>
            </span>
          )}
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{project.title}</h3>
        <p className={`mt-1 text-sm font-mono ${a.text}`}>{project.tagline}</p>
        <p className="mt-4 text-muted leading-relaxed">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <li key={t} className="px-2.5 py-1 rounded-md text-[11px] font-mono border border-line bg-bg-alt text-muted">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 flex items-center justify-between gap-3">
          <button
            onClick={() => onOpen(project)}
            className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold hover:text-accent transition-colors"
          >
            Details
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono border border-line hover:border-accent/60 hover:text-accent transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            Code
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
