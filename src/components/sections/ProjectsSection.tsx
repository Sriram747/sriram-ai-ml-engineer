import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/projects';
import { StatusBadge } from '../common/StatusBadge';
import { SimulationBadge } from '../common/SimulationBadge';

interface ProjectsSectionProps {
  renderVisual?: (project: ProjectItem) => ReactNode;
}

export function DefaultProjectVisualFallback({ project }: { project: ProjectItem }) {
  return (
    <div className="lab-grid-bg relative flex h-72 w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-700/40 bg-[#060b1c] p-5 sm:h-80">
      <div className="flex items-center justify-between gap-2">
        <SimulationBadge label={project.simulationLabel} />
        <span className="font-mono text-xs text-slate-400">#{project.number}</span>
      </div>

      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">
          Pipeline Flow
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {project.workflow.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <span className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1.5 text-xs text-slate-200">
                {step}
              </span>
              {i < project.workflow.length - 1 && (
                <span className="text-cyan-400" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Interactive visual loads when WebGL is enabled and motion is allowed.
      </p>
    </div>
  );
}

export function ProjectsSection({ renderVisual }: ProjectsSectionProps) {
  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            Selected Work
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects &amp; Research
          </h2>
          <p className="text-sm text-slate-300 sm:text-base">
            Each entry distinguishes between implemented features, research experiments, and proposed architecture modules.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {PROJECTS.map((project, index) => {
            const visualFirst = index % 2 === 1;
            return (
              <article
                key={project.slug}
                className="lab-card overflow-hidden rounded-3xl p-6 sm:p-8"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div
                    className={`space-y-5 lg:col-span-6 ${
                      visualFirst ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-cyan-400">
                        PROJECT {project.number}
                      </span>
                      <StatusBadge status={project.status} />
                    </div>

                    <h3 className="text-2xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-slate-300">
                      {project.overview}
                    </p>

                    <div className="grid gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4 text-xs leading-relaxed text-slate-300 sm:grid-cols-2">
                      <div>
                        <p className="font-semibold uppercase tracking-wider text-slate-400">
                          Problem
                        </p>
                        <p className="mt-1">{project.problem}</p>
                      </div>
                      <div>
                        <p className="font-semibold uppercase tracking-wider text-slate-400">
                          My Contribution
                        </p>
                        <p className="mt-1">{project.contribution}</p>
                      </div>
                    </div>

                    {project.disclaimer && (
                      <p className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-200">
                        {project.disclaimer}
                      </p>
                    )}

                    <ul className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 text-[11px] font-mono text-slate-200"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        to={project.detailRoute}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600/90 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                      >
                        <span>
                          {project.sceneType === 'research'
                            ? 'Open Research Page'
                            : 'View Details'}
                        </span>
                        {project.sceneType === 'research' ? (
                          <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </Link>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      visualFirst ? 'lg:order-1' : ''
                    }`}
                  >
                    {renderVisual ? (
                      renderVisual(project)
                    ) : (
                      <DefaultProjectVisualFallback project={project} />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
