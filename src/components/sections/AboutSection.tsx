import { Brain, Cpu, Layers } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { StatusBadge } from '../common/StatusBadge';

const HIGHLIGHT_ICONS = [Cpu, Brain, Layers];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            About
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {PROFILE.aboutHeading}
          </h2>
          <p className="text-base leading-relaxed text-slate-300">
            {PROFILE.aboutIntro}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PROFILE.aboutHighlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <article
                key={item.title}
                className="lab-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-cyan-400/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-cyan-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <StatusBadge status={item.status} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
