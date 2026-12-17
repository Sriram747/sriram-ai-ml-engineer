export interface ResumeProject {
  title: string;
  stack: string;
  bullets: string[];
}

export interface ResumeData {
  name: string;
  headline: string;
  phone: string;
  email: string;
  location: string;
  linkedinDisplay: string;
  linkedinUrl: string;
  summary: string[];
  skills: { label: string; value: string }[];
  projects: ResumeProject[];
  experience: {
    role: string;
    company: string;
    period: string;
    bullets: string[];
  }[];
  education: string[];
  achievements: string[];
}

export const RESUME_CONTENT: ResumeData = {
  name: 'SRIRAM S',
  headline:
    'AI / ML Engineer Candidate — Transformers, PyTorch, Model Evaluation & Inference Pipelines',
  phone: '+91-75501-37786',
  email: 'sriramsofficial1672@gmail.com',
  location: 'Vellore, Tamil Nadu, India (available for on-site work in Chennai)',
  linkedinDisplay: 'linkedin.com/in/sri-ram-s-a21a20264',
  linkedinUrl: 'https://linkedin.com/in/sri-ram-s-a21a20264',
  summary: [
    'M.Sc. AI & ML student (VIT Vellore) with a Computer Science degree, hands-on with transformer-based models, PyTorch, Hugging Face and end-to-end ML pipelines.',
    'Built FinAssist, a multilingual conversational AI chatbot: an XLM-RoBERTa intent-classification model served through a Flask REST API for low-latency inference, plus a reproducible pipeline that benchmarked three models (DistilBERT, LLaMA 3.2-1B, IndicBART) spanning encoder-only, decoder-only and seq2seq architectures across six Indian languages.',
    'Experienced in data preprocessing, validation and evaluation workflows: SQL, Pandas and NumPy on text, sensor and patient-record datasets, followed by model evaluation.',
    'Seeking an AI/ML Engineer role to grow into ML systems and infrastructure: model efficiency, inference optimization and large-scale training pipelines.',
  ],
  skills: [
    {
      label: 'Deep Learning & Transformers',
      value:
        'PyTorch, Hugging Face Transformers (XLM-RoBERTa, mBERT, DistilBERT, IndicBART), Large Language Models (LLaMA 3.2-1B), Neural Networks, Model Selection, Evaluation & Benchmarking, Text Classification',
    },
    {
      label: 'Programming & Fundamentals',
      value:
        'Python, Object-Oriented Programming, Data Structures & Algorithms, Flask, REST APIs, JSON Request/Response Design, Logging',
    },
    {
      label: 'Pipelines & Deployment',
      value:
        'End-to-End ML Pipelines, Inference Pipelines, Model Deployment, Data Cleaning, Preprocessing & Validation, ETL, Real-Time Monitoring',
    },
    {
      label: 'ML & Data',
      value:
        'Scikit-learn, Anomaly Detection (Isolation Forest), SQL (joins, aggregations), Pandas, NumPy, Plotly',
    },
    {
      label: 'Tools',
      value: 'Git, GitHub, Jupyter Notebook, VS Code',
    },
  ],
  projects: [
    {
      title: 'FinAssist – Multilingual Financial Conversational AI Chatbot',
      stack:
        'Python, PyTorch, XLM-RoBERTa, Hugging Face Transformers, LLaMA 3.2-1B, Flask, REST API, JSON',
      bullets: [
        'Built an XLM-RoBERTa intent-classification model for a conversational AI chatbot and integrated it into a backend service behind a Flask REST API with JSON request/response contracts for low-latency multilingual inference.',
        'Designed a reproducible evaluation pipeline benchmarking 3 language models (DistilBERT, LLaMA 3.2-1B, IndicBART) across 6 Indian languages, covering encoder-only, decoder-only and seq2seq architectures, to support data-driven model selection; documented results for publication.',
        'Developing a real-time chatbot that handles Tamil, Hindi, English and code-mixed queries.',
      ],
    },
    {
      title: 'Edge-AI Predictive Maintenance System',
      stack: 'ESP32, MPU6050, Python, Isolation Forest, Scikit-learn, Gradio, Plotly',
      bullets: [
        'Built an end-to-end pipeline on resource-constrained hardware covering sensor data collection, CSV logging, Normal / Warning / Critical status logic and a live web dashboard for real-time monitoring.',
        'Integrated an Isolation Forest anomaly-detection model (StandardScaler, contamination 0.15) with the logged data, with a Gradio dashboard showing anomaly counts, decision scores and vibration trends.',
      ],
    },
    {
      title: 'Healthcare Data Analysis Dashboard',
      stack: 'Python, Pandas, Plotly, Scikit-learn',
      bullets: [
        'Processed raw patient records (missing values, duplicates, inconsistent formats, outliers) into analysis-ready data through cleaning and preprocessing.',
        'Built an interactive dashboard with exploratory predictive modeling in Scikit-learn and evaluated model results.',
      ],
    },
  ],
  experience: [
    {
      role: 'Data Analyst Intern',
      company: '8Queens Software Technologies Private Limited, Chennai',
      period: 'Jun 2025 – Jul 2025',
      bullets: [
        'Collected, queried and analyzed e-commerce and marketing datasets using Python and SQL (joins, aggregations) to surface customer engagement and spending trends.',
        'Cleaned and validated data, preparing analysis-ready datasets for machine learning and reporting.',
        'Worked with mentors to translate business requirements into technical tasks and delivered written recommendations to the team.',
      ],
    },
  ],
  education: [
    'M.Sc. Artificial Intelligence & Machine Learning — VIT, Vellore | CGPA 7.25/10 | 2025 – 2027 (Expected)',
    'Bachelor of Computer Science — VIT, Vellore | CGPA 8.24/10 | Graduated Aug 2025',
  ],
  achievements: [
    'Engineers Day 2026 – Project Expo (VIT Vellore): presented a technical project at the Interdisciplinary Project Display.',
  ],
};
