import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { StatusBadge } from '../components/common/StatusBadge';
import { ProjectVisualRenderer } from '../components/three/ProjectVisualRenderer';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  if (project.sceneType === 'research') {
    return <Navigate to="/research/financial-stress-intelligence" replace />;
  }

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
          <span className="font-mono text-xs text-cyan-400">
            PROJECT {project.number}
          </span>
          <StatusBadge status={project.status} />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {project.title}
        </h1>
        <p className="text-base leading-relaxed text-slate-300">{project.overview}</p>
      </div>

      <div className="mt-8">
        <ProjectVisualRenderer project={project} />
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="lab-card rounded-2xl p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
            Problem
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.problem}
          </p>
        </section>

        <section className="lab-card rounded-2xl p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
            My Contribution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.contribution}
          </p>
        </section>
      </div>

      <section className="lab-card mt-6 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Workflow
        </h2>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {project.workflow.map((step, idx) => (
            <div key={step} className="flex items-center gap-2">
              <span className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200">
                {step}
              </span>
              {idx < project.workflow.length - 1 && (
                <span className="text-cyan-400" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="lab-card mt-6 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Key Details &amp; Module Status
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-300">
          {project.keyDetails.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {project.modules.map((mod) => (
            <div
              key={mod.name}
              className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">{mod.name}</h3>
                <StatusBadge status={mod.status} />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {mod.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {project.constraints && project.constraints.length > 0 && (
        <section className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-200">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            <h2>Scope Boundaries</h2>
          </div>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-amber-100">
            {project.constraints.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="lab-card mt-6 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
          Technologies
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
