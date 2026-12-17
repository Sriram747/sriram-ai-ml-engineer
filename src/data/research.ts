import { FeatureStatus } from './profile';

export interface ResearchModuleRow {
  module: string;
  paperScope: string;
  status: FeatureStatus;
  codeReality: string;
}

export const RESEARCH_SYSTEM = {
  title:
    'Real-Time Multilingual Predictive Financial Stress Intelligence System with Mental Health Chatbot Support',
  disclaimer: 'AI Conversational Research Prototype – Not for Clinical Diagnosis.',
  overview:
    'A research architecture combining personal financial telemetry (time-series forecasting, financial stress scoring, and anomaly detection) with a safety-oriented multilingual mental health support chatbot.',
  architectureStack: [
    'Python',
    'Pandas',
    'ARIMA',
    'DistilBERT',
    'IndicBART',
    'LLaMA',
    'FastAPI / Flask',
    'SQLite',
    'Streamlit',
  ],
  moduleMatrix: [
    {
      module: 'CSV Upload',
      paperScope: 'User uploads personal transaction CSV files for automated ingestion.',
      status: 'Proposed',
      codeReality:
        'Not present in active FastAPI backend or frontend UI; a legacy /upload_csv handler exists only in archive/v1.',
    },
    {
      module: 'Income & Expense Analysis / Data Cleaning',
      paperScope: 'Preprocess user transactions, handle missing values, and aggregate monthly cashflow.',
      status: 'Research experiment',
      codeReality:
        'Partial preprocessing implemented in financial_forecasting.py and AnomalyDetector; transaction-level CSV schema cleaning is not wired to the live UI.',
    },
    {
      module: 'Spending Categories (Essentials / Discretionary / Savings)',
      paperScope: 'Categorize raw transactions into Essentials, Discretionary, and Savings buckets.',
      status: 'Proposed',
      codeReality:
        'FinancialStressEngine expects pre-aggregated fields (rent, food, transport, emi, education, misc, savings); automatic transaction categorization is not active.',
    },
    {
      module: 'ARIMA Forecasting',
      paperScope: 'Forecast short-term expense trajectories with confidence intervals.',
      status: 'Research experiment',
      codeReality:
        'Implemented in backend/services/financial/financial_forecasting.py with ADF/KPSS stationarity checks, AIC/BIC grid search, and offline evaluation scripts; not yet exposed as a live UI endpoint.',
    },
    {
      module: 'Financial Stress Score (FSI)',
      paperScope: 'Compute composite financial stress index from income, debt, savings, and trend.',
      status: 'Research experiment',
      codeReality:
        'Implemented in backend/financial_stress_engine.py (4-component weighted score with offline calibration); not yet fed into live RiskService or UI.',
    },
    {
      module: 'Months-Until-Broke Indicator',
      paperScope: 'Estimate financial runway when monthly expenses exceed income.',
      status: 'Research experiment',
      codeReality:
        'Implemented as compute_savings_depletion() in FinancialStressEngine; not yet surfaced in the live frontend.',
    },
    {
      module: 'Threshold-Based & Ensemble Anomaly Detection',
      paperScope: 'Flag unusual spending spikes or irregular financial entries.',
      status: 'Research experiment',
      codeReality:
        'Offline AnomalyDetector ensemble (Isolation Forest, LOF, One-Class SVM, Z-score) implemented and tested; not yet wired to FastAPI routes.',
    },
    {
      module: 'Multilingual Support Chatbot',
      paperScope: 'Multilingual conversational support using DistilBERT, IndicBART, and LLaMA with safety checks.',
      status: 'Implemented',
      codeReality:
        'Active backend/app runs a 10-stage FastAPI + Next.js/Streamlit pipeline (langdetect, English distilroberta emotion, rule-based intent/risk, temporal decay, trajectory, policy, ChromaDB RAG, Gemini LLM, safety verifier). DistilBERT, IndicBART, and LLaMA 3.2-1B reside in archive/v1/backend.',
    },
  ] as ResearchModuleRow[],
  safetyNotes: [
    'All crisis and mental health responses are strictly positioned as research prototypes.',
    'Not intended for clinical diagnosis, medical advice, or emergency replacement.',
    'Audit notes verify that automated evaluation tables clearly separate draft synthetic runs from external dataset runs.',
  ],
};
