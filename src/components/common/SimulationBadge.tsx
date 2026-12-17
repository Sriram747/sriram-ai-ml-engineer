interface SimulationBadgeProps {
  label?: string;
}

export function SimulationBadge({ label = 'Illustrative simulation' }: SimulationBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-600/50 bg-slate-900/80 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-slate-300">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
      {label}
    </span>
  );
}
