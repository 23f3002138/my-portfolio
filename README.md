# Yaswanth Vaddi · Portfolio

Personal portfolio site for Yaswanth Vaddi, a BSc Programming and Data Science graduate from IIT Madras (2023–2026) and a final-year B.Tech Mechanical Engineering student at JNTU Hyderabad (2023–2027). It shows my projects, my part in a team project, my skills, a resume slot and contact details.

Built with **Next.js (App Router, static export)**, **TypeScript**, **Tailwind CSS v4** and **Framer Motion**. Light and dark themes (follows the system, with a toggle), scroll-reveal animations, a cursor spotlight on cards, and it respects `prefers-reduced-motion`.

---

## Projects

### RehaX: Rehabilitation Motion Games · [rehabitation](https://github.com/23f3002138/rehabitation)
Markerless motion-tracking rehab system that turns physiotherapy exercises into **27 browser games**. A Kinect V2 or an ordinary webcam (Google MediaPipe Pose) tracks the skeleton; the system measures joint angles for 12 clinical exercises, counts only reps with correct form, flags compensation, and saves per-session reports (range of motion, SPARC/LDLJ smoothness, symmetry). A built-in simulator works without hardware.
**Stack:** Python, MediaPipe, Kinect V2 (PyKinect2), OpenCV, NumPy, JavaScript, HTML canvas, pytest.

### Hospital Management System V2 · [Hospital_Management_App_V2_23f3002138](https://github.com/23f3002138/Hospital_Management_App_V2_23f3002138)
Role-based hospital app for admins, doctors and patients. A Vue 3 SPA talks to a Flask REST API secured with JWT. Celery workers with a Redis broker send daily appointment reminders and monthly doctor reports (Celery Beat), and build patients' treatment-history exports in the background.
**Stack:** Vue 3, Vue Router, Vuex, Bootstrap 5, Flask, Flask-SQLAlchemy, Flask-JWT-Extended, Celery, Redis, xhtml2pdf.
**Live demo:** https://hospital-management-yaswanth.vercel.app

### Quiz Master · [quiz_master_23f3002138](https://github.com/23f3002138/quiz_master_23f3002138)
Flask quiz platform. Admins manage subjects → chapters → quizzes → questions and users; users take quizzes, get scored immediately and review their past attempts.
**Stack:** Flask, Flask-SQLAlchemy, Flask-Login, Flask-Migrate, Jinja2, SQLite.
**Live demo:** https://quiz-master-yaswanth.vercel.app

### BDM Capstone: Business Data Analysis · [BDM-Capstone-Data-Analysis](https://github.com/23f3002138/BDM-Capstone-Data-Analysis)
Business Data Management capstone on historical sales data: RFM customer segmentation, ABC product classification, SARIMA and Holt demand forecasting, product profitability and pricing/cost scenario modelling.
**Stack:** Python, Pandas, NumPy, Matplotlib, Seaborn, Statsmodels, Jupyter, Excel.

### Cinema Audience Forecasting · [cinema-audience-forecasting](https://github.com/23f3002138/cinema-audience-forecasting)
Kaggle competition to predict visitors per theatre per day. Joins booking, visit, theatre and calendar data and engineers lag, rolling-window and booking-trend features for LightGBM, CatBoost and Random Forest models. Leaderboard score: **0.27**.
**Stack:** Python, Pandas, NumPy, LightGBM, CatBoost, scikit-learn, Matplotlib.

## Team project

### SocioNeed: Society Management System · [aggarwal-muskan/MAY2026-Team-006](https://github.com/aggarwal-muskan/MAY2026-Team-006)
IIT Madras Software Engineering course project: a society management app (Vue 3 + Pinia, Flask + SQLAlchemy) with portals for residents, admins, service providers and security staff.

**My role: testing and AI features.** From my commits:
- Wrote the backend pytest suites (auth, units/societies, notices/events, complaints, bookings, visitors, negative/boundary cases), then edge-case and failure tests (forgot-password, token lifecycle, slot edge cases, booking concurrency, complaint transitions, DB failure paths).
- Consolidated them into a 146-case API suite plus extended-coverage tests with an evidence generator, and fixed the API defects they found.
- Built the Google Gemini integration: service layer, prompt library and AI endpoints (notice drafting/summaries, translation, complaint priority classification, event planning, meeting minutes, rules Q&A, feedback analysis), with admin/resident UI and tests.
- Fixed portal UI issues (priority filters, notice formatting, reactive state, button styles).

---

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Edit the content

- Projects, team project and skills: `data/projects.ts`
- Education & milestones: `data/achievements.ts`
- Contact email/links: `components/ContactSection.tsx`

### Add the resume
1. Put the PDF at `public/resume.pdf`.
2. In `components/ResumeSection.tsx`, set `RESUME_AVAILABLE = true`.

## Deploy

The site is a static export (`output: 'export'`), so any static host works.

- **GitHub Pages:** `.github/workflows/deploy-pages.yml` builds and deploys on every push to `main`. Turn it on once in *Settings → Pages → Source: GitHub Actions*. The site will be at `https://23f3002138.github.io/my-portfolio/`. For a custom domain, remove the `NEXT_PUBLIC_BASE_PATH` line from the workflow and add the domain in Pages settings.
- **Vercel:** import the repo; the defaults work.
- **Netlify:** build command `npm run build`, publish directory `out`.
