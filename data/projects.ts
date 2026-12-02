// All project facts below were checked against each repository's README,
// source tree and commit history. Keep them accurate when editing.

export type Accent = 'cyan' | 'emerald' | 'violet' | 'amber' | 'rose' | 'indigo';

export interface ArchitectureNode {
  title: string;
  sub: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  summary: string;
  overview: string;
  features: { title: string; detail: string }[];
  stack: string[];
  flow?: ArchitectureNode[];
  highlight?: { label: string; value: string };
  github: string;
  /** Live demo URL (only for apps that are deployed). */
  demo?: string;
  /** Label for the GitHub button, e.g. 'Notebooks & reports'. */
  githubLabel?: string;
  accent: Accent;
  note?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'rehax',
    title: 'RehaX: Rehabilitation Motion Games',
    tagline: 'Markerless motion-tracking physiotherapy games',
    category: 'Computer vision · Health tech',
    summary:
      'Turns physiotherapy exercises into 27 browser games. A Kinect V2 or an ordinary webcam tracks the body, measures joint angles, counts only valid reps and saves a report for every session.',
    overview:
      'You move in front of a Kinect V2 or a webcam; the system tracks your skeleton, measures joint angles, validates each repetition and drives a game with your movement. Each sensor runs as its own Python process and publishes skeleton frames to a small local message hub. The game server computes angles, checks form and streams results to the browser, where the games are drawn on an HTML canvas. A built-in simulator lets anyone try it without hardware.',
    features: [
      { title: '3 motion sources', detail: 'Kinect V2 (25-joint 3D skeleton with depth), any webcam through Google MediaPipe Pose, or a built-in movement simulator.' },
      { title: '12 clinical exercises', detail: 'Elbow, knee, shoulder, hip, neck and trunk movements plus sit-to-stand, with live angle, range of motion, velocity and rep counting.' },
      { title: 'Only valid reps score', detail: 'Each repetition is checked for form; compensation such as leaning or shoulder hiking is flagged.' },
      { title: 'Session reports', detail: 'Range of motion over time, movement smoothness (SPARC / LDLJ), symmetry and rep-by-rep detail, per patient.' },
    ],
    stack: ['Python', 'MediaPipe Pose', 'Kinect V2 (PyKinect2)', 'OpenCV', 'NumPy', 'JavaScript', 'HTML Canvas', 'pytest'],
    flow: [
      { title: 'Sensor process', sub: 'Kinect V2 · Webcam · Simulator' },
      { title: 'Message hub', sub: 'Pure-Python local bus' },
      { title: 'Game server', sub: 'Angles · rep validation' },
      { title: 'Browser games', sub: '27 canvas games + reports' },
    ],
    highlight: { label: 'Games', value: '27' },
    github: 'https://github.com/23f3002138/rehabitation',
    accent: 'indigo',
    note: 'Research and patient-engagement tool, not a certified medical device.',
  },
  {
    id: 'hospital-management-v2',
    title: 'Hospital Management System V2',
    tagline: 'Vue 3 SPA + Flask REST API with Celery jobs',
    category: 'Full-stack web',
    summary:
      'Role-based hospital app for admins, doctors and patients. Celery workers with a Redis broker handle daily appointment reminders, monthly doctor reports and treatment-history exports in the background.',
    overview:
      'A Vue 3 single-page app (Vue Router, Vuex, Bootstrap 5, Axios) talks to a Flask REST API secured with JWT. Admins manage departments, doctors and patients; doctors set availability and complete treatments; patients find doctors, book appointments and export their history. Celery Beat schedules a daily 8:00 reminder job and a monthly report on the 1st, and exports are generated asynchronously so the API never blocks.',
    features: [
      { title: 'Three role portals', detail: 'Separate admin, doctor and patient views with JWT auth and bcrypt password hashing.' },
      { title: 'Scheduled jobs', detail: 'Celery Beat sends daily appointment reminders and monthly activity reports to doctors by email.' },
      { title: 'Async exports', detail: 'Patients request their treatment history; a Celery task builds it and emails the file.' },
      { title: 'PDF generation', detail: 'Reports rendered to PDF with xhtml2pdf.' },
    ],
    stack: ['Vue 3', 'Vue Router', 'Vuex', 'Bootstrap 5', 'Flask', 'Flask-SQLAlchemy', 'Flask-JWT-Extended', 'Celery', 'Redis', 'xhtml2pdf'],
    flow: [
      { title: 'Vue 3 SPA', sub: 'Vuex state · Axios' },
      { title: 'Flask REST API', sub: 'JWT · role checks' },
      { title: 'SQLAlchemy', sub: 'Models & persistence' },
      { title: 'Redis + Celery', sub: 'Beat schedules · workers' },
    ],
    github: 'https://github.com/23f3002138/Hospital_Management_App_V2_23f3002138',
    demo: 'https://hospital-management-yaswanth.vercel.app',
    accent: 'emerald',
  },
  {
    id: 'quiz-master',
    title: 'Quiz Master',
    tagline: 'Quiz management and assessment app in Flask',
    category: 'Full-stack web',
    summary:
      'Admins organise subjects, chapters and quizzes and write questions; users take quizzes, get scored instantly and track their history.',
    overview:
      'A server-rendered Flask app with separate admin and user route modules. Admins manage the subject → chapter → quiz → question hierarchy and users; users register, attempt quizzes and see their past scores. Data lives in SQLite through Flask-SQLAlchemy, with Flask-Migrate for schema changes and Flask-Login for sessions.',
    features: [
      { title: 'Admin dashboard', detail: 'Create and edit subjects, chapters, quizzes and questions, and manage users.' },
      { title: 'User dashboard', detail: 'Take quizzes, get immediate scores and review past attempts.' },
      { title: 'Role-based auth', detail: 'Registration and login with Flask-Login and separate admin/user routes.' },
    ],
    stack: ['Python', 'Flask', 'Flask-SQLAlchemy', 'Flask-Login', 'Flask-Migrate', 'Jinja2', 'SQLite', 'HTML/CSS'],
    github: 'https://github.com/23f3002138/quiz_master_23f3002138',
    demo: 'https://quiz-master-yaswanth.vercel.app',
    accent: 'violet',
  },
  {
    id: 'bdm-capstone',
    title: 'BDM Capstone: Business Data Analysis',
    tagline: 'Segmentation, forecasting and profitability on real sales data',
    category: 'Data analytics',
    summary:
      'Business Data Management capstone: RFM customer segmentation, ABC product classification, SARIMA and Holt demand forecasting, and margin scenario modelling on historical sales data.',
    overview:
      'The project tackles three business problems in three notebooks: segmenting customers by purchasing behaviour, forecasting demand to plan inventory, and analysing product-level profitability. The workflow runs from cleaning and EDA through RFM analysis, demand analysis, time-series forecasting, ABC classification, profitability analysis and pricing/cost scenarios, with proposal, mid-term and final reports.',
    features: [
      { title: 'RFM segmentation', detail: 'Recency, frequency and monetary scores group customers into actionable segments.' },
      { title: 'Demand forecasting', detail: 'SARIMA and Holt linear-trend models for future demand.' },
      { title: 'ABC classification', detail: 'Products ranked by contribution to prioritise inventory.' },
      { title: 'Scenario modelling', detail: 'Impact of pricing and cost changes on product margins.' },
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Statsmodels', 'Jupyter', 'Excel'],
    github: 'https://github.com/23f3002138/BDM-Capstone-Data-Analysis',
    githubLabel: 'Notebooks & reports',
    accent: 'amber',
  },
  {
    id: 'cinema-forecasting',
    title: 'Cinema Audience Forecasting',
    tagline: 'Kaggle competition: predict visitors per theatre per day',
    category: 'Machine learning',
    summary:
      'Merges booking, theatre and calendar data from several sources and engineers lag, rolling-window and booking-trend features to forecast cinema attendance with gradient-boosted models.',
    overview:
      'Built for a Kaggle forecasting competition. Eight CSVs (online and POS bookings, visits, theatre metadata, ID mappings, calendar info) are cleaned and joined, then date, day-of-week, lag, rolling-statistic and theatre-level history features feed LightGBM, CatBoost and Random Forest models evaluated on the competition metric.',
    features: [
      { title: 'Multi-source merge', detail: 'Booking, visit, theatre and date tables joined into one time-series dataset.' },
      { title: 'Temporal features', detail: 'Lag features, rolling statistics, booking trends and theatre-level history.' },
      { title: 'Model comparison', detail: 'LightGBM, CatBoost and Random Forest tested against the leaderboard.' },
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'LightGBM', 'CatBoost', 'scikit-learn', 'Matplotlib', 'Kaggle'],
    highlight: { label: 'Leaderboard score', value: '0.27' },
    github: 'https://github.com/23f3002138/cinema-audience-forecasting',
    githubLabel: 'Notebook',
    accent: 'rose',
  },
];

export const GROUP_PROJECT = {
  title: 'SocioNeed: Society Management System',
  course: 'Software Engineering course · team project',
  summary:
    'Full-stack society management app with role-based portals for residents, admins, service providers and security staff: notices, complaints, amenity bookings, visitors and maintenance.',
  stack: ['Vue 3', 'Vite', 'Pinia', 'Flask', 'SQLAlchemy', 'JWT', 'SQLite', 'pytest', 'Google Gemini API'],
  github: 'https://github.com/aggarwal-muskan/MAY2026-Team-006',
  role: 'Testing and AI features',
  contributions: [
    {
      title: 'Backend test suites',
      detail:
        'Wrote pytest suites for the Flask API: auth, units and societies, notices and events, complaints, bookings, visitors, and negative and boundary cases.',
    },
    {
      title: 'Edge-case and failure tests',
      detail:
        'Added tests for forgot-password, token lifecycle, slot edge cases, booking concurrency, complaint status transitions and database failure paths.',
    },
    {
      title: '146-case API suite',
      detail:
        'Consolidated the tests into one API suite plus extended-coverage tests with a test-evidence generator, and fixed the API defects they exposed in auth, bookings, complaints, events, units and visitors.',
    },
    {
      title: 'Gemini AI features',
      detail:
        'Built the Gemini service, prompt library and AI endpoints (notice drafting and summaries, translation, complaint priority classification, event planning, meeting minutes, rules Q&A, feedback analysis) with admin and resident UI and tests.',
    },
    {
      title: 'Portal fixes',
      detail: 'Fixed admin and resident portal UI: priority filter alignment, notice formatting, missing reactive state and button styles.',
    },
  ],
};

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'] },
  { group: 'Web', items: ['Flask', 'Vue 3', 'Vuex / Pinia', 'Jinja2', 'REST APIs', 'JWT auth', 'Bootstrap', 'Next.js', 'Tailwind CSS'] },
  { group: 'Data & ML', items: ['Pandas', 'NumPy', 'scikit-learn', 'LightGBM', 'CatBoost', 'Statsmodels', 'Matplotlib', 'Seaborn', 'Jupyter'] },
  { group: 'Computer vision', items: ['MediaPipe Pose', 'OpenCV', 'Kinect V2', 'Joint-angle kinematics'] },
  { group: 'Mechanical design', items: ['AutoCAD', 'ANSYS'] },
  { group: 'Systems & tools', items: ['SQLAlchemy', 'SQLite', 'Celery', 'Redis', 'pytest', 'Git & GitHub', 'Gemini API'] },
];
