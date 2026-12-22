# 🎓 AISMS — AI-Based Student Management System

> A full-stack university management monorepo: admissions, attendance, transcripts, fees in BDT and dual-AI analytics — in one deployable service.

[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-API-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Neon](https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=for-the-badge&logo=postgresql&logoColor=black)](https://neon.tech/)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

**[Source](https://github.com/NoorAbdullah02/aisms)**

## The problem

Most universities in Bangladesh still run attendance, grades and fees across spreadsheets and paper registers. Students queue for a transcript; faculty re-enter marks; nobody can answer "who is at risk of failing?" before the exam.

## What I built

- **Three role-based portals** — System Administrator, Faculty and Student, each with its own permissions and dashboard.
- **Academic core** — faculties, departments, courses, credit weights, semesters, seat limits and enrolment rosters.
- **Attendance engine** — date-based marking, bulk actions, and automatic flagging of students below the 75% exam-eligibility threshold.
- **Grades & transcripts** — automated GPA/CGPA calculation and printable official transcripts.
- **Finance in BDT (৳)** — fee ledgers, invoices and payment tracking.
- **Dual-AI analytics** — Mistral AI with a Grok/xAI fallback for predictions and student-risk insights, streamed over WebSockets.
- **Single-origin deployment** — Express serves the API, WebSocket server and the compiled React SPA, so there is no CORS setup and one service is enough.

## Stack

`React 19` · `Vite` · `Three.js` · `Express` · `Drizzle ORM` · `Neon PostgreSQL` · `Socket.io` · `Mistral AI` · `xAI Grok` · `Brevo` · `Cloudinary`

## Run it locally

```bash
git clone https://github.com/NoorAbdullah02/aisms.git
cd aisms
npm install
# set DATABASE_URL and AI keys, then:
npm run dev
```

The repo README documents the schema, API routes and the one-click Render deploy.
