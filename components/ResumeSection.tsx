'use client';

import { FileText, Download, Clock } from 'lucide-react';
import Reveal from './Reveal';
import DecodeText from './DecodeText';

// To publish the resume: put the PDF at public/resume.pdf and set this to true.
const RESUME_AVAILABLE = false;
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const RESUME_URL = `${base}/resume.pdf`;

export default function ResumeSection() {
  return (
    <section id="resume" className="px-5 py-24 sm:py-32 bg-bg-alt/60 border-y border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-card p-8 sm:p-12">
            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-accent/15 blur-3xl pointer-events-none" />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent mb-3"><DecodeText text="Resume" /></p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">My resume</h2>
                <p className="mt-4 text-muted leading-relaxed">
                  My education, projects and skills on one page.
                </p>
              </div>

              {RESUME_AVAILABLE ? (
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-accent to-accent-2"
                  >
                    <FileText className="w-4 h-4" /> View resume
                  </a>
                  <a
                    href={RESUME_URL}
                    download="Yaswanth_Vaddi_Resume.pdf"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border border-line hover:border-accent/60"
                  >
                    <Download className="w-4 h-4 text-accent" /> Download PDF
                  </a>
                </div>
              ) : (
                <div className="inline-flex items-center gap-3 px-5 py-4 rounded-2xl border border-dashed border-line text-muted">
                  <Clock className="w-5 h-5 text-accent" />
                  <span className="text-sm">Resume coming soon. Meanwhile, reach out below.</span>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
