'use client';

import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { ArchitectureNode } from '@/data/projects';

export const ACCENT: Record<string, { text: string; soft: string; dot: string }> = {
  cyan: { text: 'text-cyan-600 dark:text-cyan-400', soft: 'bg-cyan-500/10 border-cyan-500/25', dot: 'bg-cyan-500' },
  emerald: { text: 'text-emerald-600 dark:text-emerald-400', soft: 'bg-emerald-500/10 border-emerald-500/25', dot: 'bg-emerald-500' },
  violet: { text: 'text-violet-600 dark:text-violet-400', soft: 'bg-violet-500/10 border-violet-500/25', dot: 'bg-violet-500' },
  amber: { text: 'text-amber-600 dark:text-amber-400', soft: 'bg-amber-500/10 border-amber-500/25', dot: 'bg-amber-500' },
  rose: { text: 'text-rose-600 dark:text-rose-400', soft: 'bg-rose-500/10 border-rose-500/25', dot: 'bg-rose-500' },
  indigo: { text: 'text-indigo-600 dark:text-indigo-400', soft: 'bg-indigo-500/10 border-indigo-500/25', dot: 'bg-indigo-500' },
};

export default function ArchitectureDiagram({ flow, accent }: { flow: ArchitectureNode[]; accent: string }) {
  const a = ACCENT[accent] ?? ACCENT.cyan;
  return (
    <div className="flex flex-col sm:flex-row sm:items-stretch gap-2">
      {flow.map((node, i) => (
        <Fragment key={node.title}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.08 }}
            className={`flex-1 p-3 rounded-xl border ${a.soft}`}
          >
            <div className={`text-sm font-semibold ${a.text}`}>{node.title}</div>
            <div className="text-xs text-muted mt-0.5">{node.sub}</div>
          </motion.div>
          {i < flow.length - 1 && (
            <ArrowRight className="w-4 h-4 text-muted self-center shrink-0 rotate-90 sm:rotate-0" />
          )}
        </Fragment>
      ))}
    </div>
  );
}
