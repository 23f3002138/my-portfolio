'use client';

import { MILESTONES } from '@/data/achievements';
import Reveal from './Reveal';
import DecodeText from './DecodeText';

// Education, shown as a compact row of cards.
export default function AchievementsTimeline() {
  return (
    <section id="journey" className="px-5 pb-24 sm:pb-32">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent mb-6"><DecodeText text="Education" /></p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
          {MILESTONES.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-line bg-card p-5">
                <div className="flex items-center justify-between text-[11px] font-mono text-muted">
                  <span>{m.org}</span>
                  <span>{m.date}</span>
                </div>
                <h3 className="mt-3 font-semibold leading-snug">{m.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{m.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
