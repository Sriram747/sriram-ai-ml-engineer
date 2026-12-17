export type FeatureStatus = 'Implemented' | 'Research experiment' | 'Proposed';

export interface ProfileData {
  name: string;
  title: string;
  heroSubtitle: string;
  coreMessage: string;
  summary: string;
  location: string;
  email: string;
  linkedinUrl: string | null;
  githubUrl: string | null;
  availability: string;
  resumePdfPath: string | null;
  aboutHeading: string;
  aboutIntro: string;
  aboutHighlights: {
    title: string;
    description: string;
    status: FeatureStatus;
  }[];
}

export const PROFILE: ProfileData = {
  name: 'Sriram S',
  title: 'AI / ML Engineer | Generative AI | Machine Learning | Deep Learning | NLP',
  heroSubtitle: 'Building intelligent systems through AI, machine learning and generative AI',
  coreMessage: 'I build intelligent systems that solve real-world problems.',
  summary:
    'MSc AI and ML student building applications with machine learning, deep learning, multilingual NLP and generative AI.',
  location: 'Vellore, Tamil Nadu, India (available for on-site work in Chennai)',
  email: 'sriramsofficial1672@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/sri-ram-s-a21a20264',
  githubUrl: null,
  availability: 'Open to relevant AI/ML opportunities and internships',
  resumePdfPath: '/Sriram_S_Resume.pdf',
  aboutHeading: 'Turning Ideas Into Intelligent Solutions',
  aboutIntro:
    'I am an MSc Artificial Intelligence and Machine Learning student at VIT Vellore focusing on practical AI workflows, multilingual natural language processing, and end-to-end machine learning prototypes.',
  aboutHighlights: [
    {
      title: 'AI and ML',
      description:
        'Data preprocessing, feature scaling, anomaly detection with Isolation Forest, exploratory predictive modeling, and structured evaluation pipelines in Python and Scikit-learn.',
      status: 'Implemented',
    },
    {
      title: 'Generative AI and NLP',
      description:
        'Multilingual intent classification and transformer benchmarking across Tamil, Hindi, English, and code-mixed text using XLM-RoBERTa, DistilBERT, IndicBART, and LLaMA 3.2-1B.',
      status: 'Research experiment',
    },
    {
      title: 'End-to-End AI Systems',
      description:
        'Connecting model inference to REST APIs with Flask or FastAPI, JSON request/response contracts, logging pipelines, and interactive dashboards.',
      status: 'Implemented',
    },
  ],
};
