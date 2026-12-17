import { useState } from 'react';
import { motion } from 'framer-motion';
import { WORKFLOW_APPROACH } from '../../data/workflow';
import { StatusBadge } from '../common/StatusBadge';

export function WorkflowSection() {
  const [selectedId, setSelectedId] = useState(WORKFLOW_APPROACH[0].id);
  const activeStage =
    WORKFLOW_APPROACH.find((stage) => stage.id === selectedId) ?? WORKFLOW_APPROACH[0];

  return (
    <section id="workflow" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            Engineering Approach
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI Development Workflow
          </h2>
          <p className="text-sm text-slate-300 sm:text-base">
            My general engineering approach from raw inputs to monitored services. Individual projects implement subsets of these stages depending on scope.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="AI workflow stages"
            className="grid gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {WORKFLOW_APPROACH.map((stage) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(stage.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? 'border-cyan-400/60 bg-cyan-500/10 text-white'
                      : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-cyan-400">
                      {stage.step}
                    </span>
                    <span className="text-sm font-medium">{stage.title}</span>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSelected ? 'bg-cyan-400' : 'bg-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeStage.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="lab-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                  Stage {activeStage.step}
                </span>
                <StatusBadge status={activeStage.status} />
              </div>

              <h3 className="text-2xl font-bold text-white">{activeStage.title}</h3>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeStage.summary}
              </p>

              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Typical Tools &amp; Outputs
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeStage.artifacts.map((artifact) => (
                    <li
                      key={artifact}
                      className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-mono text-cyan-200"
                    >
                      {artifact}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-800 pt-4">
              <p className="text-xs text-slate-400">
                Presented as an engineering approach across projects, not a claim that every project implements all seven stages in production.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
