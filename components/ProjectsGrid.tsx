'use client';

import { useCallback, useState } from 'react';
import { PROJECTS, type Project } from '@/data/projects';
import ProjectCard from './ProjectCard';
import ProjectDetailModal from './ProjectDetailModal';
import { SectionHeading } from './Reveal';

export default function ProjectsGrid() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="projects" className="px-5 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Projects"
          title={
            <>
              Things I have worked on
            </>
          }
          intro="Open a project to see what I built and how. The web apps have live demos; for the others the code and reports are on GitHub."
        />
        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={setOpen} />
          ))}
        </div>
      </div>
      <ProjectDetailModal project={open} onClose={close} />
    </section>
  );
}
