import { SKILL_GROUPS } from '../../data/skills';

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            Technical Stack
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Skills &amp; Tools
          </h2>
          <p className="text-sm text-slate-300 sm:text-base">
            Core languages, frameworks, and libraries applied across machine learning, NLP, and backend prototyping.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="lab-card rounded-2xl p-6 transition-colors hover:border-cyan-400/30"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-slate-700/80 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-100"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
