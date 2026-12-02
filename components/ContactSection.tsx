'use client';

import { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import Reveal from './Reveal';
import DecodeText from './DecodeText';

const EMAIL = '23f3002138@ds.study.iitm.ac.in';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section id="contact" className="px-5 py-24 sm:py-36">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent mb-3"><DecodeText text="Contact" /></p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Get in touch
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 text-muted text-lg leading-relaxed">
            I am looking for full-time roles and internships. Feel free to email me.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 inline-flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-3xl sm:rounded-full border border-line bg-card max-w-full">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-accent to-accent-2"
            >
              <Mail className="w-4 h-4" /> Email me
            </a>
            <button
              onClick={copy}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-mono text-muted hover:text-fg transition-colors break-all"
              aria-label="Copy email address"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
              {copied ? 'Copied!' : EMAIL}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex justify-center">
            <a
              href="https://github.com/23f3002138"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-mono text-muted hover:text-accent transition-colors"
            >
              <GithubIcon className="w-4 h-4" /> github.com/23f3002138 <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
