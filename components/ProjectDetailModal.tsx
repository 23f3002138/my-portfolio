'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Info, ExternalLink } from 'lucide-react';
import type { Project } from '@/data/projects';
import ArchitectureDiagram, { ACCENT } from './ArchitectureDiagram';
import { GithubIcon } from './Icons';

export default function ProjectDetailModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-6" role="dialog" aria-modal="true" aria-label={project.title}>
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative w-full max-w-3xl max-h-[92svh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-line bg-card shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-card/90 backdrop-blur border-b border-line">
              <span className={`text-xs font-mono ${ACCENT[project.accent].text}`}>{project.category}</span>
              <button onClick={onClose} aria-label="Close" className="w-9 h-9 grid place-items-center rounded-full border border-line hover:border-accent/60">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 sm:px-8 py-6 space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{project.title}</h2>
                <p className="mt-3 text-muted leading-relaxed">{project.overview}</p>
                {project.note && (
                  <p className="mt-4 flex gap-2 text-xs text-muted p-3 rounded-xl bg-bg-alt border border-line">
                    <Info className="w-4 h-4 shrink-0 text-accent" />
                    {project.note}
                  </p>
                )}
              </div>

              {project.flow && (
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-3">How it works</h3>
                  <ArchitectureDiagram flow={project.flow} accent={project.accent} />
                </div>
              )}

              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-3">What I built</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((f) => (
                    <div key={f.title} className="p-4 rounded-2xl border border-line bg-bg-alt">
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        <Check className="w-4 h-4 text-accent" />
                        {f.title}
                      </div>
                      <p className="mt-1.5 text-sm text-muted leading-relaxed">{f.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-3">Tech used</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <li key={t} className="px-2.5 py-1 rounded-md text-xs font-mono border border-line bg-bg-alt">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-accent hover:opacity-90"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live demo
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-line hover:border-accent/60"
                >
                  <GithubIcon className="w-4 h-4" />
                  {project.githubLabel ? `${project.githubLabel} on GitHub` : 'View on GitHub'}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
