export interface Milestone {
  id: string;
  title: string;
  org: string;
  date: string;
  detail: string;
}

// Education and verifiable milestones only. Add dates/grades from the resume.
export const MILESTONES: Milestone[] = [
  {
    id: 'iitm-bs',
    title: 'BS in Data Science & Applications',
    org: 'IIT Madras',
    date: 'Ongoing',
    detail: 'Statistics, machine learning, app development (Flask, Vue), business data management and software engineering.',
  },
  {
    id: 'mech',
    title: 'Mechanical Engineering',
    org: 'B.Tech',
    date: 'Ongoing',
    detail: 'Engineering foundation in mechanics and kinematics, studied alongside the IIT Madras data science degree.',
  },
  {
    id: 'kaggle',
    title: 'Kaggle forecasting competition',
    org: 'Cinema Audience Forecasting',
    date: '2025',
    detail: 'Leaderboard score of 0.27 with gradient-boosted models and temporal feature engineering.',
  },
  {
    id: 'se-team',
    title: 'Software Engineering team project',
    org: 'SocioNeed · IIT Madras',
    date: '2026',
    detail: 'Owned API testing (146-case suite) and the Gemini-powered AI features.',
  },
];
