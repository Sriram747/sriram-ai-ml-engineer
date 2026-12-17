import { Download, FileText, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useResumeAvailability } from '../../hooks/useResumeAvailability';

export function ResumeSection() {
  const { available, checked, resumeUrl } = useResumeAvailability();

  return (
    <section id="resume" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="lab-card flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              Resume
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Interested in My Technical Journey?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              {PROFILE.availability}. Review my academic background, internship experience, and technical projects.
            </p>
            {checked && !available && (
              <p className="rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs text-slate-300">
                Resume PDF has not been attached to <code className="text-cyan-300">public/Sriram_S_Resume.pdf</code> yet. Add the PDF there to enable direct download.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {available && (
              <a
                href={resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume (PDF)
              </a>
            )}

            {available && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Open PDF
              </a>
            )}

            {!available && PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600/90 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                View LinkedIn
              </a>
            )}

            {!available && (
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Request Resume
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
