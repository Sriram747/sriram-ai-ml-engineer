import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { RESEARCH_SYSTEM } from '../data/research';
import { StatusBadge } from '../components/common/StatusBadge';

export function ResearchPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300 hover:text-cyan-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Projects
      </Link>

      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Research Page
          </span>
          <StatusBadge status="Research experiment" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {RESEARCH_SYSTEM.title}
        </h1>

        <p className="text-base leading-relaxed text-slate-300">
          {RESEARCH_SYSTEM.overview}
        </p>

        <div
          role="note"
          className="flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-100"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
          <p className="font-medium">{RESEARCH_SYSTEM.disclaimer}</p>
        </div>
      </div>

      <section className="lab-card mt-8 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Architecture Stack
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {RESEARCH_SYSTEM.architectureStack.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="lab-card mt-6 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Module-by-Module Status (Paper Scope vs. Codebase)
        </h2>
        <p className="mt-2 text-xs text-slate-400">
          Each module is marked as Implemented, Research experiment, or Proposed based on verified codebase audit status.
        </p>

        <div className="mt-5 space-y-4">
          {RESEARCH_SYSTEM.moduleMatrix.map((row) => (
            <article
              key={row.module}
              className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">{row.module}</h3>
                <StatusBadge status={row.status} />
              </div>
              <p className="mt-2 text-xs text-slate-300">
                <span className="font-semibold text-slate-400">Paper Scope: </span>
                {row.paperScope}
              </p>
              <p className="mt-1.5 text-xs text-slate-300">
                <span className="font-semibold text-slate-400">Observed Status: </span>
                {row.codeReality}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="lab-card mt-6 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Research Boundaries
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
          {RESEARCH_SYSTEM.safetyNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
