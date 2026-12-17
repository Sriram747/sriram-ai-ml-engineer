import { FeatureStatus } from './profile';

export interface ProjectModule {
  name: string;
  status: FeatureStatus;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  status: FeatureStatus;
  sceneType: 'finassist' | 'research' | 'edge-ai' | 'healthcare' | 'footstep';
  detailRoute: string;
  simulationLabel: string;
  overview: string;
  problem: string;
  contribution: string;
  technologies: string[];
  workflow: string[];
  keyDetails: string[];
  modules: ProjectModule[];
  constraints?: string[];
  disclaimer?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'finassist-multilingual-chatbot',
    number: '01',
    title: 'FinAssist: Multilingual Financial Chatbot',
    shortTitle: 'FinAssist',
    status: 'Implemented',
    sceneType: 'finassist',
    detailRoute: '/projects/finassist-multilingual-chatbot',
    simulationLabel: 'Illustrative simulation',
    overview:
      'A multilingual financial intent classification chatbot with an XLM-RoBERTa classifier served via a Flask REST API and a reproducible cross-architecture benchmarking pipeline.',
    problem:
      'Financial support assistants often struggle with regional languages and code-mixed queries across Indian languages, creating inconsistent intent routing.',
    contribution:
      'Built the XLM-RoBERTa intent classifier behind a Flask REST API using explicit JSON request and response contracts, and built a reproducible pipeline benchmarking DistilBERT, LLaMA 3.2-1B, and IndicBART across six Indian languages.',
    technologies: [
      'Python',
      'PyTorch',
      'Hugging Face Transformers',
      'XLM-RoBERTa',
      'DistilBERT',
      'IndicBART',
      'LLaMA 3.2-1B',
      'Flask',
      'REST API',
      'JSON',
    ],
    workflow: [
      'Query',
      'Intent classification',
      'Language processing',
      'Response',
    ],
    keyDetails: [
      'Supports Tamil, Hindi, English, and code-mixed user queries.',
      'Flask REST API enforces structured JSON request and response contracts.',
      'Evaluation pipeline compares encoder-only (DistilBERT), decoder-only (LLaMA 3.2-1B), and sequence-to-sequence (IndicBART) designs across six Indian languages.',
    ],
    modules: [
      {
        name: 'XLM-RoBERTa Intent Classifier & Flask REST API',
        status: 'Implemented',
        detail: 'Serves intent predictions over JSON request and response contracts.',
      },
      {
        name: 'Six-Language Model Benchmarking Pipeline',
        status: 'Research experiment',
        detail: 'Compares DistilBERT, LLaMA 3.2-1B, and IndicBART architectures.',
      },
    ],
  },
  {
    slug: 'financial-stress-intelligence',
    number: '02',
    title: 'Real-Time Multilingual Predictive Financial Stress Intelligence System with Mental Health Chatbot Support',
    shortTitle: 'Financial Stress Intelligence',
    status: 'Research experiment',
    sceneType: 'research',
    detailRoute: '/research/financial-stress-intelligence',
    simulationLabel: 'Illustrative simulation',
    overview:
      'An ongoing research system connecting personal financial stress indicators, time-series forecasting, and anomaly alerts with a safety-gated multilingual mental health support chatbot.',
    problem:
      'Financial strain and emotional distress frequently reinforce each other, yet conversational support tools rarely account for financial signals or structured multi-turn safety verification.',
    contribution:
      'Designed the multi-module architecture combining financial forecasting, stress indexing, anomaly detection, and a multi-stage conversational pipeline with explicit research audit tracking of implemented vs. proposed modules.',
    technologies: [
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
    workflow: [
      'Financial Input & Preprocessing',
      'ARIMA Forecasting & Stress Index',
      'Anomaly Detection',
      'Multilingual NLP & Temporal Risk',
      'Safety-Verified Chatbot Response',
    ],
    keyDetails: [
      'Includes dedicated research page tracking each paper module as Implemented, Research experiment, or Proposed.',
      'Active codebase separates offline financial modules (ARIMA, FSI, AnomalyDetector) from the live conversational pipeline.',
      'Includes clinical boundary notice: "AI Conversational Research Prototype – Not for Clinical Diagnosis."',
    ],
    modules: [
      {
        name: 'CSV Upload & Spending Categories (Essentials / Discretionary / Savings)',
        status: 'Proposed',
        detail: 'Not wired in active FastAPI backend or frontend UI (legacy prototype only in archive).',
      },
      {
        name: 'ARIMA Forecasting, Financial Stress Score & Months-Until-Broke',
        status: 'Research experiment',
        detail: 'Implemented as offline Python modules and evaluated in scripts; not yet exposed via live API/UI.',
      },
      {
        name: 'Threshold & Ensemble Anomaly Detection',
        status: 'Research experiment',
        detail: 'Offline Python pipeline using Isolation Forest, LOF, One-Class SVM, and Z-score; not yet connected to live UI.',
      },
      {
        name: 'Multilingual Support Chatbot Pipeline',
        status: 'Implemented',
        detail: '10-stage streaming pipeline with language detection, emotion/risk scoring, temporal state, RAG, LLM generation, and safety checks.',
      },
    ],
    disclaimer: 'AI Conversational Research Prototype – Not for Clinical Diagnosis.',
  },
  {
    slug: 'edge-ai-predictive-maintenance',
    number: '03',
    title: 'Edge-AI Predictive Maintenance',
    shortTitle: 'Edge-AI Maintenance',
    status: 'Implemented',
    sceneType: 'edge-ai',
    detailRoute: '/projects/edge-ai-predictive-maintenance',
    simulationLabel: 'Illustrative simulation',
    overview:
      'An IoT sensor monitoring prototype with ESP32 hardware logging and a separate Python Isolation Forest anomaly analysis pipeline.',
    problem:
      'Small motor testbeds need accessible telemetry logging and offline anomaly inspection before deploying heavier monitoring workflows.',
    contribution:
      'Built the ESP32 sensor-logging firmware with a local web dashboard, LCD/buzzer status indicators, and a separate Python pipeline running StandardScaler and Isolation Forest on the collected CSV logs.',
    technologies: [
      'ESP32',
      'MPU6050',
      'DHT11',
      'BMP280',
      'L298N Motor Driver',
      'Python',
      'Scikit-learn',
      'StandardScaler',
      'Isolation Forest',
      'Gradio',
      'Plotly',
    ],
    workflow: [
      'Motor Speed Input & Sensor Readout',
      'ESP32 Web Dashboard & CSV Logging',
      'StandardScaler Normalization',
      'Isolation Forest (contamination 0.15)',
      'Gradio & Plotly Anomaly Inspection',
    ],
    keyDetails: [
      'Hardware stack: ESP32, MPU6050, DHT11, BMP280, L298N motor driver with BO motor, potentiometer, 16x2 LCD, and buzzer.',
      'Firmware status bands (Normal, Warning, High Warning, Critical) are threshold rules driven by the potentiometer motor-speed setting.',
      'MPU6050 vibration/motion readings are displayed and logged to CSV for offline Python analysis.',
    ],
    modules: [
      {
        name: 'ESP32 Firmware Dashboard & CSV Logger',
        status: 'Implemented',
        detail: 'Threshold-based status bands driven by potentiometer speed setting; logs MPU6050, DHT11, and BMP280 readings.',
      },
      {
        name: 'Offline Isolation Forest Pipeline',
        status: 'Research experiment',
        detail: 'Separate Python pipeline applying StandardScaler and Isolation Forest (contamination 0.15) with Gradio and Plotly plots.',
      },
    ],
    constraints: [
      'Does not run ML inference on the ESP32 microcontroller.',
      'Firmware status bands reflect potentiometer speed thresholds, not measured vibration classification.',
    ],
  },
  {
    slug: 'healthcare-data-analysis-dashboard',
    number: '04',
    title: 'Healthcare Data Analysis Dashboard',
    shortTitle: 'Healthcare Dashboard',
    status: 'Implemented',
    sceneType: 'healthcare',
    detailRoute: '/projects/healthcare-data-analysis-dashboard',
    simulationLabel: 'Illustrative simulation',
    overview:
      'A data cleaning, exploratory predictive modeling, and interactive visualization workflow for structured patient records.',
    problem:
      'Raw healthcare tables often contain missing entries, duplicates, inconsistent formatting, and extreme outliers that skew downstream exploratory models.',
    contribution:
      'Implemented the end-to-end cleaning pipeline, built exploratory Scikit-learn predictive baselines with evaluation checks, and created an interactive Plotly dashboard.',
    technologies: ['Python', 'Pandas', 'Plotly', 'Scikit-learn'],
    workflow: [
      'Raw Patient Records',
      'Missing Value, Duplicate, Format & Outlier Cleaning',
      'Analysis-Ready Dataset',
      'Exploratory Predictive Modeling & Evaluation',
      'Interactive Plotly Dashboard',
    ],
    keyDetails: [
      'Addresses missing values, duplicate rows, inconsistent formats, and outliers prior to modeling.',
      'All displayed visual charts in this portfolio use synthetic sample data only.',
    ],
    modules: [
      {
        name: 'Data Cleaning & Validation Pipeline',
        status: 'Implemented',
        detail: 'Handles missing values, duplicates, format standardization, and outlier handling.',
      },
      {
        name: 'Exploratory Modeling & Interactive Dashboard',
        status: 'Research experiment',
        detail: 'Exploratory Scikit-learn models paired with Plotly visual summaries.',
      },
    ],
  },
  {
    slug: 'footstep-energy-harvesting',
    number: '05',
    title: 'Footstep Energy Harvesting (Academic Capstone)',
    shortTitle: 'Footstep Energy Capstone',
    status: 'Proposed',
    sceneType: 'footstep',
    detailRoute: '/projects/footstep-energy-harvesting',
    simulationLabel: 'Illustrative simulation',
    overview:
      'An academic capstone system concept converting mechanical footstep pressure via piezoelectric transducers into LiFePO4 storage for charging low-power electrical devices (such as mobile phones) with RFID-gated monitoring.',
    problem:
      'High-footfall walkways dissipate mechanical kinetic energy that could be demonstrated in a low-power energy storage and device-charging monitoring testbed.',
    contribution:
      'Designed the concept architecture combining piezoelectric sensors, Arduino UNO monitoring, LiFePO4 storage and power management for electrical device charging, RFID authentication, and a monitoring web interface with alerts.',
    technologies: [
      'Piezoelectric Sensors',
      'Arduino UNO',
      'LiFePO4 Storage',
      'Power Management',
      'RFID Authentication',
      'Monitoring Web App',
    ],
    workflow: [
      'Footstep Pressure',
      'Piezoelectric Conversion',
      'LiFePO4 Storage',
      'Power Management',
      'Device Charging & Monitoring',
    ],
    keyDetails: [
      'Follows the capstone concept scope strictly without claiming unverified output wattage, charging speed, or field performance.',
      'Interactive 3D tile demonstrates the conceptual flow from footstep pressure through LiFePO4 storage to charging a mobile or low-power electrical load.',
    ],
    modules: [
      {
        name: 'Piezoelectric Tile & Energy Flow Architecture',
        status: 'Proposed',
        detail: 'Conceptual conversion and storage architecture; no measured electrical output claimed.',
      },
      {
        name: 'RFID Authentication & Monitoring Web App Concept',
        status: 'Proposed',
        detail: 'Planned monitoring interface with alert states.',
      },
    ],
  },
];
