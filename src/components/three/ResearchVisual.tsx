import { RESEARCH_SYSTEM } from '../../data/research';
import { SimulationBadge } from '../common/SimulationBadge';
import { StatusBadge } from '../common/StatusBadge';

export function ResearchVisual() {
  return (
    <div className="lab-grid-bg flex h-72 w-full flex-col justify-between overflow-y-auto rounded-2xl border border-slate-700/40 bg-[#060b1c] p-5 sm:h-80">
      <div className="flex items-center justify-between gap-2">
        <SimulationBadge label="Illustrative simulation" />
        <span className="font-mono text-[11px] text-cyan-300">
          Module Status Map
        </span>
      </div>

      <div className="my-3 grid gap-2 sm:grid-cols-2">
        {RESEARCH_SYSTEM.moduleMatrix.slice(0, 6).map((item) => (
          <div
            key={item.module}
            className="flex flex-col justify-between gap-1.5 rounded-xl border border-slate-800 bg-slate-950/75 p-2.5"
          >
            <p className="text-xs font-medium text-slate-200">{item.module}</p>
            <div>
              <StatusBadge status={item.status} />
            </div>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-amber-200/90">
        {RESEARCH_SYSTEM.disclaimer}
      </p>
    </div>
  );
}
