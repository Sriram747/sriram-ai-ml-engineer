import { FeatureStatus } from './profile';

export interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  artifacts: string[];
  status: FeatureStatus;
}

export const WORKFLOW_APPROACH: WorkflowStage[] = [
  {
    id: 'collection',
    step: '01',
    title: 'Data Collection',
    summary:
      'Gather structured datasets, CSV sensor logs, or domain corpora while documenting source provenance and privacy boundaries.',
    artifacts: ['SQL queries', 'ESP32 CSV logs', 'Public & synthetic benchmarks'],
    status: 'Implemented',
  },
  {
    id: 'preprocessing',
    step: '02',
    title: 'Preprocessing',
    summary:
      'Clean missing values, duplicates, formats, and outliers; scale numerical features and normalize text inputs.',
    artifacts: ['Pandas ETL', 'StandardScaler', 'Text normalization'],
    status: 'Implemented',
  },
  {
    id: 'development',
    step: '03',
    title: 'Model Development',
    summary:
      'Train or fine-tune classical ML detectors, forecasting baselines, and transformer architectures suited to the task.',
    artifacts: ['Isolation Forest', 'XLM-RoBERTa', 'ARIMA / DistilBERT'],
    status: 'Research experiment',
  },
  {
    id: 'evaluation',
    step: '04',
    title: 'Evaluation',
    summary:
      'Run reproducible splits, ablations, and latency or classification checks while keeping synthetic and real runs distinct.',
    artifacts: ['Cross-validation', 'Model comparisons', 'Error inspection'],
    status: 'Research experiment',
  },
  {
    id: 'api',
    step: '05',
    title: 'API Integration',
    summary:
      'Expose inference behind clean REST endpoints with explicit JSON request and response contracts.',
    artifacts: ['Flask REST API', 'FastAPI routes', 'JSON schemas'],
    status: 'Implemented',
  },
  {
    id: 'deployment',
    step: '06',
    title: 'Deployment',
    summary:
      'Package interactive web interfaces, dashboards, or hardware-coupled logging views for repeatable demonstration.',
    artifacts: ['Interactive UI', 'Gradio / Plotly', 'Streamlit'],
    status: 'Implemented',
  },
  {
    id: 'monitoring',
    step: '07',
    title: 'Monitoring & Safety',
    summary:
      'Track threshold rules, anomaly alerts, and post-generation safety checks where human oversight is required.',
    artifacts: ['Threshold alerts', 'Safety rules', 'Audit logs'],
    status: 'Proposed',
  },
];
