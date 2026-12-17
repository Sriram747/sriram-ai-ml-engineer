import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE } from '../../data/timeline';

export function TimelineSection() {
  return (
    <section id="timeline" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            Background
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience, Education &amp; Participation
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-cyan-300">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <h3>Experience</h3>
            </div>

            <div className="relative space-y-6 border-l border-slate-800 pl-6">
              {EXPERIENCE.map((item) => (
                <article key={`${item.role}-${item.period}`} className="lab-card relative rounded-2xl p-6">
                  <span
                    className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-cyan-400 bg-[#050814]"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs text-cyan-300">{item.period}</p>
                  <h4 className="mt-1 text-lg font-semibold text-white">
                    {item.role}
                  </h4>
                  <p className="text-sm text-slate-300">
                    {item.organization} · {item.location}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-slate-300">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="pt-2">
              <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-cyan-300">
                <Award className="h-4 w-4" aria-hidden="true" />
                <h3>Achievement</h3>
              </div>

              <div className="mt-4 space-y-4">
                {ACHIEVEMENTS.map((item) => (
                  <article key={item.title} className="lab-card rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-200">
                        {item.kind}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {item.event}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-300">{item.institution}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-cyan-300">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <h3>Education</h3>
            </div>

            <div className="relative space-y-6 border-l border-slate-800 pl-6">
              {EDUCATION.map((item) => (
                <article key={item.degree} className="lab-card relative rounded-2xl p-6">
                  <span
                    className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-violet-400 bg-[#050814]"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs text-violet-300">{item.period}</p>
                  <h4 className="mt-1 text-lg font-semibold text-white">
                    {item.degree}
                  </h4>
                  <p className="text-sm text-slate-300">{item.institution}</p>
                  <p className="mt-3 inline-block rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-200">
                    {item.score}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
