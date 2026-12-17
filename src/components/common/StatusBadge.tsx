import { FeatureStatus } from '../../data/profile';

const STATUS_STYLES: Record<FeatureStatus, string> = {
  Implemented: 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30',
  'Research experiment': 'bg-cyan-500/10 text-cyan-300 border-cyan-400/30',
  Proposed: 'bg-violet-500/10 text-violet-300 border-violet-400/30',
};

interface StatusBadgeProps {
  status: FeatureStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide ${STATUS_STYLES[status]}`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
