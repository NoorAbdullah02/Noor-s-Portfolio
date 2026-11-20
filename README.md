# Sheikh Noor Abdullah — Personal Portfolio

[![Website](https://img.shields.io/badge/Live_Site-noor.is--a.dev-4f46e5?style=for-the-badge&logo=googlechrome&logoColor=white)](https://noor.is-a.dev)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Node_Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Neon](https://img.shields.io/badge/Neon_Postgres-00E599?style=for-the-badge&logo=postgresql&logoColor=black)](https://neon.tech/)
[![Groq](https://img.shields.io/badge/Groq_AI-F05A28?style=for-the-badge&logo=fastapi&logoColor=white)](https://groq.com/)

A full-stack, responsive developer portfolio with real-time AI assistance, 3D interactive graphics, visitor analytics, and automated email notifications.

🌐 **Live Demo:** [https://noor.is-a.dev](https://noor.is-a.dev)

---

## ✨ Features

- **⚡ 3D Interactive Hero Scene:** Desktop WebGL visual built with Three.js and React Three Fiber with mouse-tracking dynamics.
- **📱 Fully Responsive Mobile Layout:** Optimized image presentation, touch-friendly navigation, and adaptive badge placement.
- **🤖 Context-Aware AI Chat Assistant:** Powered by Groq LLM to answer visitor inquiries regarding skills, research papers, and background.
- **📊 Real-Time GitHub Showcase:** Server-side proxy with caching to display latest public repositories without rate-limit constraints.
- **🛡️ Protected Visitor Admin Panel:** Dedicated `/admin` route providing analytics, real-time message tracking, and chat logs.
- **📬 Instant Notifications:** Integrated with Brevo transactional email API for visitor arrival alerts and contact form submissions.
- **💾 Cloud Persistence:** Powered by Neon PostgreSQL with automatic failover to local storage for local development.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, Framer Motion, Three.js, React Three Fiber, Lucide / React Icons
- **Backend:** Node.js, Express 5, PostgreSQL (`pg`), Nodemailer, Axios
- **Database & Cloud:** Neon PostgreSQL, Render Web Service, Cloudflare Edge
- **APIs & Services:** Groq Cloud AI, Brevo API, GitHub REST API

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ installed
- npm 10+

### Installation & Local Run

```bash
# 1. Clone the repository
git clone https://github.com/NoorAbdullah02/Noor-s-Portfolio.git
cd Noor-s-Portfolio

# 2. Install all dependencies (root, backend, frontend)
npm run install:all

# 3. Setup environment variables
cp backend/.env.example backend/.env

# 4. Start concurrent development servers
npm run dev
```

Visit `http://localhost:5173` in your browser. The Vite dev server automatically proxies API calls to the Express server running on port `5000`.

---

## ⚙️ Environment Variables

Configure these keys in `backend/.env` for local testing or within your hosting dashboard:

| Variable | Description | Default / Required |
| :--- | :--- | :--- |
| `PORT` | Express listening port | `5000` |
| `SITE_URL` | Public site domain URL | `https://noor.is-a.dev` |
| `DATABASE_URL` | Neon PostgreSQL connection string | Optional (falls back to local JSON) |
| `GROQ_API_KEY` | Groq API key for portfolio chat | Optional |
| `BREVO_API_KEY` | Transactional email key from Brevo | Optional |
| `BREVO_SENDER_EMAIL`| Verified sender email address | Required if Brevo key set |
| `CONTACT_TO_EMAIL` | Inbox destination for notifications | `sheikhnoorabdullah02@gmail.com` |
| `GITHUB_TOKEN` | GitHub Personal Access Token | Recommended for rate limits |
| `ADMIN_PASSWORD` | Password for the `/admin` portal | Optional |

---

## 📦 Production Build

```bash
# Compile frontend assets
npm run build

# Start the full-stack server
npm start
```

---

## 🌟 Support

If you find this portfolio repository helpful or inspiring, please give it a **Star (⭐)** on GitHub!
