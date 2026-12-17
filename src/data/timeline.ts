export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  institution: string;
  kind: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Data Analyst Intern',
    organization: '8Queens Software Technologies Private Limited',
    location: 'Chennai',
    period: 'June–July 2025',
    points: [
      'Collected, queried and analyzed e-commerce and marketing datasets with Python and SQL (joins, aggregations).',
      'Identified customer engagement and spending trends.',
      'Cleaned, validated and prepared analysis-ready datasets.',
      'Worked with mentors to turn business requirements into technical tasks and delivered written recommendations to the team.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'MSc Artificial Intelligence and Machine Learning',
    institution: 'VIT Vellore',
    period: '2025–2027 (expected)',
    score: 'CGPA 7.25/10',
  },
  {
    degree: 'Bachelor of Computer Science',
    institution: 'VIT Vellore',
    period: 'Graduated August 2025',
    score: 'CGPA 8.24/10',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Certificate of Participation, Interdisciplinary Project Display',
    event: 'Engineers Day 2026',
    institution: 'VIT Vellore',
    kind: 'Participation',
  },
];
