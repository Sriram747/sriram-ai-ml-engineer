import { useState } from 'react';
import { Activity, Database, Filter, Sparkles } from 'lucide-react';
import { SimulationBadge } from '../common/SimulationBadge';
import { StatusBadge } from '../common/StatusBadge';

type DashboardTab = 'cleaning' | 'distribution' | 'trend';
type CohortKey = 'all' | 'cardio' | 'metabolic';

const COHORT_LABELS: Record<CohortKey, string> = {
  all: 'All Synthetic Records',
  cardio: 'Cardio Sample',
  metabolic: 'Metabolic Sample',
};

const SYNTHETIC_SUMMARY: Record<
  CohortKey,
  {
    rawRows: string;
    cleanedRows: string;
    issuesFixed: string;
    exploratorySplit: string;
    cleaningBars: { label: string; rawPct: number; cleanedPct: number; color: string }[];
    distribution: { label: string; pct: number; color: string }[];
    trendPoints: number[];
  }
> = {
  all: {
    rawRows: '1,200 (synth)',
    cleanedRows: '1,056 (synth)',
    issuesFixed: '144 flagged',
    exploratorySplit: '80 / 20 split',
    cleaningBars: [
      { label: 'Missing values imputed', rawPct: 24, cleanedPct: 0, color: 'bg-rose-400' },
      { label: 'Duplicate entries removed', rawPct: 14, cleanedPct: 0, color: 'bg-amber-400' },
      { label: 'Formats normalized', rawPct: 31, cleanedPct: 100, color: 'bg-cyan-400' },
      { label: 'Outliers capped / reviewed', rawPct: 18, cleanedPct: 12, color: 'bg-violet-400' },
    ],
    distribution: [
      { label: 'Low Risk Band (Synth)', pct: 54, color: '#10b981' },
      { label: 'Moderate Band (Synth)', pct: 31, color: '#38bdf8' },
      { label: 'Elevated Band (Synth)', pct: 15, color: '#8b5cf6' },
    ],
    trendPoints: [34, 41, 39, 48, 52, 57, 63, 61, 68, 74],
  },
  cardio: {
    rawRows: '640 (synth)',
    cleanedRows: '572 (synth)',
    issuesFixed: '68 flagged',
    exploratorySplit: '80 / 20 split',
    cleaningBars: [
      { label: 'Missing values imputed', rawPct: 20, cleanedPct: 0, color: 'bg-rose-400' },
      { label: 'Duplicate entries removed', rawPct: 11, cleanedPct: 0, color: 'bg-amber-400' },
      { label: 'Formats normalized', rawPct: 28, cleanedPct: 100, color: 'bg-cyan-400' },
      { label: 'Outliers capped / reviewed', rawPct: 15, cleanedPct: 9, color: 'bg-violet-400' },
    ],
    distribution: [
      { label: 'Low Risk Band (Synth)', pct: 48, color: '#10b981' },
      { label: 'Moderate Band (Synth)', pct: 35, color: '#38bdf8' },
      { label: 'Elevated Band (Synth)', pct: 17, color: '#8b5cf6' },
    ],
    trendPoints: [30, 36, 40, 44, 51, 55, 59, 64, 66, 71],
  },
  metabolic: {
    rawRows: '560 (synth)',
    cleanedRows: '484 (synth)',
    issuesFixed: '76 flagged',
    exploratorySplit: '80 / 20 split',
    cleaningBars: [
      { label: 'Missing values imputed', rawPct: 29, cleanedPct: 0, color: 'bg-rose-400' },
      { label: 'Duplicate entries removed', rawPct: 17, cleanedPct: 0, color: 'bg-amber-400' },
      { label: 'Formats normalized', rawPct: 35, cleanedPct: 100, color: 'bg-cyan-400' },
      { label: 'Outliers capped / reviewed', rawPct: 21, cleanedPct: 14, color: 'bg-violet-400' },
    ],
    distribution: [
      { label: 'Low Risk Band (Synth)', pct: 60, color: '#10b981' },
      { label: 'Moderate Band (Synth)', pct: 27, color: '#38bdf8' },
      { label: 'Elevated Band (Synth)', pct: 13, color: '#8b5cf6' },
    ],
    trendPoints: [38, 42, 45, 49, 54, 60, 65, 67, 72, 78],
  },
};

export function HealthcareChartVisual() {
  const [tab, setTab] = useState<DashboardTab>('cleaning');
  const [cohort, setCohort] = useState<CohortKey>('all');
  const [stageMode, setStageMode] = useState<'raw' | 'cleaned'>('cleaned');

  const data = SYNTHETIC_SUMMARY[cohort];

  const polylinePoints = data.trendPoints
    .map((val, idx) => {
      const x = 14 + (idx / (data.trendPoints.length - 1)) * 272;
      const y = 92 - ((val - 20) / 70) * 72;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const areaPoints = `14,96 ${polylinePoints} 286,96`;

  return (
    <div className="lab-grid-bg flex min-h-[22rem] w-full flex-col justify-between gap-4 rounded-2xl border border-slate-700/50 bg-[#060b1c] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <SimulationBadge label="Illustrative simulation · Synthetic data only" />
          <StatusBadge status="Implemented" />
        </div>

        <div className="flex items-center gap-1.5">
          <Filter className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
          <select
            aria-label="Select synthetic healthcare cohort"
            value={cohort}
            onChange={(e) => setCohort(e.target.value as CohortKey)}
            className="rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-200 focus:border-cyan-400 focus:outline-none"
          >
            {(Object.keys(COHORT_LABELS) as CohortKey[]).map((key) => (
              <option key={key} value={key}>
                {COHORT_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-2.5">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Input</p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-white">
            {data.rawRows}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-2.5">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Clean Set</p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-emerald-300">
            {data.cleanedRows}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-2.5">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Anomalies</p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-amber-300">
            {data.issuesFixed}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-2.5">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Modeling</p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-cyan-300">
            {data.exploratorySplit}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Healthcare analytics views">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'cleaning'}
            onClick={() => setTab('cleaning')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
              tab === 'cleaning'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <Database className="h-3 w-3" aria-hidden="true" />
            Cleaning
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'distribution'}
            onClick={() => setTab('distribution')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
              tab === 'distribution'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Cohort Bands
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'trend'}
            onClick={() => setTab('trend')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
              tab === 'trend'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <Activity className="h-3 w-3" aria-hidden="true" />
            Completeness Trend
          </button>
        </div>

        {tab === 'cleaning' && (
          <div className="flex rounded-lg border border-slate-700/80 bg-slate-900 p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setStageMode('raw')}
              className={`rounded-md px-2 py-0.5 font-medium transition ${
                stageMode === 'raw' ? 'bg-blue-600 text-white' : 'text-slate-300'
              }`}
            >
              Raw
            </button>
            <button
              type="button"
              onClick={() => setStageMode('cleaned')}
              className={`rounded-md px-2 py-0.5 font-medium transition ${
                stageMode === 'cleaned' ? 'bg-cyan-600 text-white' : 'text-slate-300'
              }`}
            >
              Cleaned
            </button>
          </div>
        )}
      </div>

      {tab === 'cleaning' && (
        <div className="space-y-2.5">
          {data.cleaningBars.map((bar) => {
            const pct = stageMode === 'raw' ? bar.rawPct : bar.cleanedPct;
            return (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>{bar.label}</span>
                  <span className="font-mono text-slate-400">
                    {stageMode === 'raw' ? 'Raw sample' : 'Post-ETL'}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${bar.color}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'distribution' && (
        <div className="space-y-3">
          <div className="flex h-4 w-full overflow-hidden rounded-full border border-slate-700/60 bg-slate-900">
            {data.distribution.map((seg) => (
              <div
                key={seg.label}
                style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
                title={`${seg.label}: ${seg.pct}% (synthetic)`}
              />
            ))}
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            {data.distribution.map((seg) => (
              <div
                key={seg.label}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5"
              >
                <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span>{seg.label}</span>
                </div>
                <p className="mt-1 font-mono text-xs font-semibold text-white">
                  {seg.pct}% (synth)
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'trend' && (
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
          <svg
            viewBox="0 0 300 105"
            className="h-28 w-full"
            role="img"
            aria-label="Synthetic record completeness trend across preprocessing batches"
          >
            <defs>
              <linearGradient id="hcTrendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <line x1="14" y1="24" x2="286" y2="24" stroke="#1e293b" strokeDasharray="3 3" />
            <line x1="14" y1="60" x2="286" y2="60" stroke="#1e293b" strokeDasharray="3 3" />
            <line x1="14" y1="96" x2="286" y2="96" stroke="#334155" />
            <polygon points={areaPoints} fill="url(#hcTrendFill)" />
            <polyline
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={polylinePoints}
            />
          </svg>
          <p className="mt-1 text-[11px] text-slate-400">
            Synthetic batch quality index from raw ingestion to Scikit-learn modeling readiness.
          </p>
        </div>
      )}

      <p className="text-[11px] text-slate-400">
        Visual workflow built with synthetic sample records only; no real clinical data is displayed.
      </p>
    </div>
  );
}
