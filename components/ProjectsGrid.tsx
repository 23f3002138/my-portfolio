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
          eyebrow="Selected work"
          title={
            <>
              Projects I <span className="text-gradient">built</span>
            </>
          }
          intro="From computer vision to forecasting. Every card links to the source on GitHub; open one for the details."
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
