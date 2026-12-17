import { Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#040711] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-slate-400">{PROFILE.coreMessage}</p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {PROFILE.linkedinUrl && (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              LinkedIn
            </a>
          )}
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
