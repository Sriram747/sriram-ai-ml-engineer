import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="lab-card flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              Contact
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s Build Something Intelligent.
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.availability}. Reach out directly via email.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex flex-1 items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3.5 text-sm font-medium text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-200 sm:flex-initial"
            >
              <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
