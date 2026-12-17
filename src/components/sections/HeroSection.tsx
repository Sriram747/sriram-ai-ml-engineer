import { ArrowDown, Download, Linkedin, Mail, Sparkles } from 'lucide-react';
import { ReactNode } from 'react';
import { PROFILE } from '../../data/profile';
import { useResumeAvailability } from '../../hooks/useResumeAvailability';
import { SimulationBadge } from '../common/SimulationBadge';

interface HeroSectionProps {
  sceneSlot?: ReactNode;
}

export function HeroStaticCoreFallback() {
  return (
    <div className="lab-grid-bg relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-500/5">
        <div className="absolute inset-3 rounded-full border border-blue-400/30" />
        <div className="absolute inset-8 rounded-full border border-violet-400/35" />
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/40 bg-slate-900/90 text-xs font-mono uppercase tracking-widest text-cyan-300">
          AI Core
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ sceneSlot }: HeroSectionProps) {
  const { available: resumeAvailable, resumeUrl } = useResumeAvailability();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.heroGreeting}
            </h1>
            <p className="text-base font-semibold tracking-wide text-cyan-300 sm:text-lg">
              {PROFILE.title}
            </p>
            <p className="max-w-2xl text-lg font-medium text-slate-100 sm:text-xl">
              {PROFILE.heroSubtitle}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:brightness-110"
            >
              Explore My Work
            </a>

            {resumeAvailable && (
              <a
                href={resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600/80 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-200"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
            >
              Contact Me
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label={`Email ${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          {sceneSlot ?? (
            <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-slate-700/40 bg-[#060b1c] sm:h-96">
              <div className="pointer-events-none absolute left-3 top-3 z-10">
                <SimulationBadge label="Illustrative simulation" />
              </div>
              <HeroStaticCoreFallback />
            </div>
          )}
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3.5 py-1.5 text-xs text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300 sm:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
