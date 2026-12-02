export interface Milestone {
  id: string;
  title: string;
  org: string;
  date: string;
  detail: string;
}

export const MILESTONES: Milestone[] = [
  {
    id: 'iitm-bsc',
    title: 'BSc in Programming and Data Science',
    org: 'IIT Madras',
    date: '2023 – 2026',
    detail: 'Completed. Programming, statistics, machine learning, app development and software engineering.',
  },
  {
    id: 'jntuh-btech',
    title: 'B.Tech in Mechanical Engineering',
    org: 'JNTU Hyderabad',
    date: '2023 – 2027',
    detail: 'Final year in progress.',
  },
];
