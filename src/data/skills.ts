export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    items: ['Python', 'SQL', 'OOP', 'Data Structures & Algorithms'],
  },
  {
    category: 'Machine Learning',
    items: [
      'Scikit-learn',
      'Isolation Forest',
      'Model evaluation & benchmarking',
      'Predictive analytics',
      'Preprocessing & validation',
    ],
  },
  {
    category: 'Deep Learning & NLP',
    items: [
      'PyTorch',
      'Hugging Face Transformers',
      'XLM-RoBERTa',
      'mBERT',
      'DistilBERT',
      'IndicBART',
      'LLaMA 3.2-1B',
      'Text Classification',
    ],
  },
  {
    category: 'Backend & Tools',
    items: ['Flask', 'REST APIs', 'JSON', 'Logging', 'Git', 'GitHub', 'Jupyter', 'VS Code'],
  },
  {
    category: 'Data',
    items: ['Pandas', 'NumPy', 'Plotly', 'ETL'],
  },
];
