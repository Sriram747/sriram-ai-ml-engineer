import { Download, FileText } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { RESUME_CONTENT } from '../../data/resume';
import { useResumeAvailability } from '../../hooks/useResumeAvailability';

export function ResumeSection() {
  const { available, resumeUrl } = useResumeAvailability();

  return (
    <section id="resume" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="lab-card flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              Resume
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Interested in My Technical Journey?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              {PROFILE.availability}. Read my full resume below or download the PDF copy.
            </p>
          </div>

          {available && (
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume (PDF)
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Open PDF
              </a>
            </div>
          )}
        </div>

        <article
          aria-label="Full Resume"
          className="rounded-3xl border border-slate-700/60 bg-slate-950/90 p-6 text-slate-200 shadow-xl sm:p-10"
        >
          <header className="border-b border-slate-700/80 pb-5 text-center">
            <h3 className="text-2xl font-bold tracking-wide text-white sm:text-3xl">
              {RESUME_CONTENT.name}
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-cyan-300">
              {RESUME_CONTENT.headline}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {RESUME_CONTENT.phone} |{' '}
              <a
                href={`mailto:${RESUME_CONTENT.email}`}
                className="text-cyan-300 underline decoration-cyan-500/40 underline-offset-2 hover:text-cyan-200"
              >
                {RESUME_CONTENT.email}
              </a>{' '}
              | {RESUME_CONTENT.location} |{' '}
              <a
                href={RESUME_CONTENT.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 underline decoration-cyan-500/40 underline-offset-2 hover:text-cyan-200"
              >
                {RESUME_CONTENT.linkedinDisplay}
              </a>
            </p>
          </header>

          <div className="mt-6 space-y-6 text-sm leading-relaxed">
            <section>
              <h4 className="border-b border-slate-800 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                Summary
              </h4>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-300">
                {RESUME_CONTENT.summary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="border-b border-slate-800 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                Technical Skills
              </h4>
              <div className="mt-3 space-y-1.5 text-slate-300">
                {RESUME_CONTENT.skills.map((group) => (
                  <p key={group.label}>
                    <span className="font-semibold text-white">{group.label}: </span>
                    {group.value}
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h4 className="border-b border-slate-800 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                Projects
              </h4>
              <div className="mt-3 space-y-4">
                {RESUME_CONTENT.projects.map((proj) => (
                  <div key={proj.title}>
                    <h5 className="font-semibold text-white">{proj.title}</h5>
                    <p className="text-xs italic text-cyan-200/90">{proj.stack}</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-300">
                      {proj.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="border-b border-slate-800 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                Experience
              </h4>
              <div className="mt-3 space-y-3">
                {RESUME_CONTENT.experience.map((exp) => (
                  <div key={exp.role}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-white">
                        {exp.role} — {exp.company}
                      </p>
                      <span className="font-mono text-xs text-cyan-300">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-300">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="border-b border-slate-800 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                Education
              </h4>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-300">
                {RESUME_CONTENT.education.map((edu) => (
                  <li key={edu}>{edu}</li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="border-b border-slate-800 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                Achievements
              </h4>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-300">
                {RESUME_CONTENT.achievements.map((ach) => (
                  <li key={ach}>{ach}</li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
}
