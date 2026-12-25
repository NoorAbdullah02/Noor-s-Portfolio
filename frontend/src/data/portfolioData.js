import { research, series, acceptedPapers, countWord, isFirstAuthor } from "./research.js";

export { research };

const paperCount = acceptedPapers.length;
const seriesList = series.filter((v) => v.count).map((v) => `${countWord(v.count)} at ${v.name}`).join(", ");

export const profile = {
  name: "Sheikh Noor Abdullah",
  roles: [
    "ML Researcher",
    "Full-Stack Developer",
    "Competitive Programmer",
    "ICPC Dhaka Regional Contestant",
  ],
  tagline: "Bringing Ideas to Life with Code",
  headline:
    `Final-year ICE student at BAUET and machine-learning researcher with ${countWord(paperCount)} accepted papers — I build explainable ML systems and ship full-stack products people can actually use.`,
  aboutLead: "I turn hard problems into working software — from contest algorithms to machine-learning research and embedded hardware.",
  aboutHighlight: "working software",
  focus: ["Competitive programming", "Machine-learning research", "Embedded systems & IoT", "Software development"],
  highlights: [
    { value: String(paperCount), label: "Research papers accepted" },
    { value: "ICPC", label: "Dhaka Regional contestant" },
    { value: "#1", label: "RoboSpark champion" },
  ],
  summary:
    "I am a competitive programmer with a knack for problem-solving and coding. I have experience with multiple programming languages, including C, C++, Java, Python, and others. Currently, I am a BSc student at the Bangladesh Army University of Engineering and Technology. Last year, I had the opportunity to participate in the ICPC Dhaka Regional Contest, which was an incredible experience that allowed me to gain a wealth of knowledge and sharpen my skills.",
  about: [
    `I'm a final-year ICE student at BAUET who splits his time between competitive programming and machine-learning research. I've competed at the ICPC Dhaka Regional, and my medical-imaging and clinical-data work has produced ${countWord(paperCount)} accepted papers (${seriesList}).`,
    "I also like building things you can hold: I won RoboSpark with an embedded-systems build, and I've made microcontroller projects like a handheld console on an ATmega328P. Day to day I work in C++, Python and React, and I care about models that are explainable and results that are evaluated honestly.",
  ],
  location: "Natore, Bangladesh",
  email: "sheikhnoorabdullah02@gmail.com",
  altEmail: "noor50abdullah@gmail.com",
  phones: ["01748269350", "01518750221"],
  avatar: "/images/portrait-formal.webp",
  // close crop of the same photo, for the small round frames
  face: "/images/face.webp",
  resumeUrl: "/Sheikh-Noor-Abdullah-CV.pdf",
  social: {
    github: "https://github.com/NoorAbdullah02",
    linkedin: "https://www.linkedin.com/in/sheikhnoorabdullah/",
    facebook: "https://www.facebook.com/profile.php?id=100013021931812",
    twitter: "https://x.com/NoorAbdullah101",
  },
  githubUsername: "NoorAbdullah02",
};

// No percentage bars — a skill is either something I use to ship, or it isn't.
export const skills = [
  { name: "C++", category: "language" },
  { name: "Python", category: "language" },
  { name: "C", category: "language" },
  { name: "Java", category: "language" },
  { name: "JavaScript", category: "language" },
  { name: "SQL", category: "language" },

  { name: "PyTorch", category: "tool" },
  { name: "FastAPI", category: "tool" },
  { name: "React", category: "tool" },
  { name: "Node.js & Express", category: "tool" },
  { name: "PostgreSQL", category: "tool" },
  { name: "Three.js", category: "tool" },
  { name: "Flutter", category: "tool" },
  { name: "Git & GitHub", category: "tool" },
  { name: "Linux", category: "tool" },

  { name: "Machine Learning", category: "field" },
  { name: "Computer Vision", category: "field" },
  { name: "Explainable AI", category: "field" },
  { name: "Medical Imaging", category: "field" },
  { name: "Embedded Systems & IoT", category: "field" },
  { name: "Cyber Security", category: "field" },
  { name: "Competitive Programming", category: "field" },
];

export const education = [
  {
    title: "B.Sc. in Information and Communication Engineering",
    place: "Bangladesh Army University of Engineering and Technology",
    time: "2022 — 2027 (expected)",
    cgpa: "3.74 out of 4.00 (up to semester 4.1)",
  },
  {
    title: "H.S.C. in Science Group",
    place: "M.K College, Natore",
    time: "2020 — 2022",
  },
  {
    title: "S.S.C. in Science Group",
    place: "High School, Natore",
    time: "2018 — 2020",
  },
];

// No real work experience yet — hidden from the site and CV until there is some.
// Paste these back into the array below when ready:
// { title: "IT Support & Development", place: "Imran IT, Kanaikhali, Natore", time: "2026 — Present" },
// { title: "IT Intern", place: "ABC IT, Mirpur, Natore", time: "2 Months Experience" },
// { title: "Technical Assistant", place: "Cantonment, Bonpara", time: "1 Month Experience" },
export const experience = [];

// BAUET ICT Club roles, newest first. `time` is the club term; posters are in /images/club.
export const leadership = [
  { title: "Vice President — Technical", time: "Summer 2026", slug: "vice-president-technical" },
  { title: "Vice President — Administrative", time: "Winter 2025", slug: "vice-president-administrative" },
  { title: "Chief Executive of Media & Publications", time: "Summer 2025", slug: "chief-executive-media-publications" },
  { title: "Assistant General Secretary", time: "Winter 2024", slug: "assistant-general-secretary" },
  { title: "IT Secretary — Webmaster", time: "Summer 2024", slug: "it-secretary-webmaster" },
  { title: "Executive (Communication), CPC Wing", time: "Summer 2024", slug: "executive-communication" },
  { title: "CPC Executive", time: "Summer 2024", slug: "cpc-executive" },
].map((r) => ({ ...r, image: `/images/club/${r.slug}.webp`, thumb: `/images/club/${r.slug}-thumb.webp` }));

// One line for the CVs: the club, then every role with its term.
export const leadershipCv = {
  org: "BAUET ICT Club",
  roles:
    "Vice President, Technical (Summer 2026) and Administrative (Winter 2025); Chief Executive of Media & Publications (Summer 2025); Assistant General Secretary (Winter 2024); IT Secretary and Webmaster, CPC Executive, Executive (Communication) (Summer 2024)",
};

export const achievements = [
  {
    title: "ICPC Dhaka Regional Contest",
    description:
      "Participated in the International Collegiate Programming Contest (ICPC) Dhaka Regional, competing against top university teams in algorithmic problem solving.",
    image: "/images/ICPC1.webp",
    cv: "ICPC Dhaka Regional — contestant",
  },
  {
    title: `${paperCount} Accepted Research Papers`,
    description: `${seriesList.replace(/^./, (c) => c.toUpperCase())}: ${acceptedPapers.map((p) => p.shortTitle).join(", ")}.`,
    image: null,
    icon: "paper",
    color: ["#0ea5e9", "#2563eb"],
  },
  {
    title: "RoboSpark Champion",
    description:
      "Won the RoboSpark robotics competition, demonstrating excellence in hardware design, embedded programming and real-time control systems under pressure.",
    image: null,
    icon: "robot",
    color: ["#f59e0b", "#ef4444"],
    cv: "RoboSpark — Champion",
  },
  {
    title: "Robot Making Hackathon 2025",
    description:
      "Team Glitch Weavers selected for the Robot Making Hackathon 2025, organized by Robo Tech Valley at BAUET — Dept. of ICE. Recognized for innovative robotics design and engineering skills.",
    image: null,
    icon: "code",
    color: ["#10b981", "#0ea5e9"],
    cv: "Robot Making Hackathon 2025 — selected, Team Glitch Weavers",
  },
  {
    title: "Aspire Leaders Program — Cohort 4",
    description:
      "Selected for the Aspire Leaders Program (Cohort 4, 2026) by Aspire Institute, a global leadership development program for emerging student leaders.",
    image: null,
    icon: "leader",
    color: ["#0ea5e9", "#3b82f6"],
    cv: "Aspire Leaders Program — selected, Cohort 4, 2026",
  },
  {
    title: "IT Job Quiz — 3rd Place",
    description:
      "Secured 3rd place in IT Job Quiz Competition 1, organized by BAUET ICT Club. Recognized among the top 3 performers for strong technical knowledge and competitive performance in IT topics.",
    image: null,
    icon: "quiz",
    color: ["#cd7f32", "#a0522d"],
    cv: "IT Job Quiz Competition 1 — 3rd place, BAUET ICT Club",
  },
  {
    title: "ProCon-2026 Project Competition",
    description:
      "Took part in the Project Competition at the International Professional Activities Congress (ProCon-2026), held with the 5th IEEE SPICSCON 2026 at BAUET, 13–14 August 2026.",
    image: null,
    icon: "project",
    color: ["#10b981", "#0ea5e9"],
  },
  {
    title: "Hult Prize OnCampus 2026",
    description:
      "Participated in the OnCampus Round of the Hult Prize local competition at BAUET on 22 February 2026, a global student competition for social-impact ideas.",
    image: null,
    icon: "idea",
    color: ["#ec4899", "#f59e0b"],
  },
  {
    title: "Volunteer, IEEE SPICSCON 2026",
    description:
      "Volunteered at the 5th IEEE International Conference on Signal Processing, Information, Communication and Systems (SPICSCON 2026), hosted by the IEEE BAUET Student Branch.",
    image: null,
    icon: "volunteer",
    color: ["#0ea5e9", "#2563eb"],
  },
];

export const featuredProjects = [
  {
    title: "Noor Drive — Personal Cloud Vault",
    category: "software",
    description:
      "Cross-platform cloud storage with zero server disk usage: a Next.js 15 web app, a Flutter Android client and desktop builds, all storing files through Telegram MTProto. Live in production on a custom domain with 70+ releases.",
    tags: ["Next.js 15", "Flutter", "Telegram MTProto", "PostgreSQL"],
    image: null,
    icon: "cloud",
    color: ["#2563eb", "#0ea5e9"],
    github: "https://github.com/NoorAbdullah02/open-cloud-vault",
    demo: "https://drive.noor.is-a.dev",
    cv: {
      title: "Noor Drive — Personal Cloud Vault",
      tech: "Next.js 15 · Flutter · Telegram MTProto",
      summary: "Cross-platform personal cloud storage with zero server disk usage — Next.js 15 web app, Flutter Android client and desktop builds backed by Telegram MTProto.",
      order: 0.3,
    },
  },
  {
    title: "AISMS — AI Student Management System",
    category: "software",
    description:
      "Full-stack university management monorepo with role-based portals for admins, faculty and students — attendance and grade automation, fee accounting in BDT, and dual-AI predictive analytics over WebSockets.",
    tags: ["React 19", "Express", "Neon PostgreSQL", "Three.js"],
    image: null,
    icon: "layers",
    color: ["#0284c7", "#2563eb"],
    github: "https://github.com/NoorAbdullah02/aisms",
    demo: null,
    cv: {
      title: "AISMS — AI Student Management System",
      tech: "React 19 · Express · PostgreSQL",
      summary: "Full-stack university management monorepo — role-based portals, attendance and grade automation, BDT fee accounting and dual-AI predictive analytics.",
      order: 0.4,
    },
  },
  {
    title: "BreastMNIST Ensemble Classifier",
    category: "research",
    description:
      "IEEE CSDE 2026 paper, shipped as a working demo: an ensemble of deep models with test-time augmentation for breast-ultrasound classification, with a live interface for uploading a scan and reading the prediction.",
    tags: ["PyTorch", "Medical Imaging", "Ensemble", "Research"],
    image: "/images/case-studies/breastmnist-site.webp",
    github: "https://github.com/NoorAbdullah02/BrestMinist",
    demo: "https://breastmnist-csde2026.vercel.app",
    cv: {
      title: "BreastMNIST Ensemble Classifier",
      tech: "PyTorch · Medical Imaging",
      summary: "Ensemble deep learning with test-time augmentation for breast-ultrasound classification (IEEE CSDE 2026), deployed as a live demo.",
      order: 0,
    },
  },
  {
    title: "Mini-DDSM Mammography Ensemble",
    category: "research",
    description:
      "IEEE CSDE 2026 paper with a browser demo: EfficientNet-B4 and ConvNeXtV2-Tiny classify mammograms with patient-grouped evaluation, reaching 0.891 ROC-AUC. Both models run on the visitor's own device through ONNX Runtime Web.",
    tags: ["PyTorch", "ONNX Runtime Web", "Mammography", "Research"],
    image: "/images/case-studies/mini-ddsm-site.webp",
    github: "https://github.com/NoorAbdullah02/MINI_DDSM",
    demo: "https://mini-ddsm.vercel.app",
  },
  {
    title: "Gallstone Risk Study",
    category: "research",
    description:
      "ISRC 2026 poster with a live web app: regularized logistic regression on 38 clinical and laboratory features, evaluated with leakage-aware nested cross-validation (0.890 ROC-AUC). Includes an interactive risk predictor for research demonstration.",
    tags: ["scikit-learn", "FastAPI", "Next.js", "Research"],
    image: "/images/case-studies/gallstone-site.webp",
    github: "https://github.com/NoorAbdullah02/gallstone-risk-study",
    demo: "https://gallstone-risk.onrender.com",
  },
  {
    title: "XAI-MedCrossNet++ (Breast Cancer Classification)",
    category: "research",
    description:
      "Tri-modal deep learning framework for breast cancer screening on the VinDr-Mammo dataset — fuses 512×512 mammography images, 107 PyRadiomics features and clinical metadata via a multi-head cross-attention mechanism, with Grad-CAM++ heatmaps and SHAP for explainability.",
    tags: ["PyTorch", "Deep Learning", "Medical Imaging", "XAI"],
    image: null,
    icon: "activity",
    color: ["#ef4444", "#06b6d4"],
    github: "https://github.com/NoorAbdullah02/cancer",
    demo: null,
    cv: {
      title: "XAI-MedCrossNet++",
      tech: "PyTorch · Deep Learning",
      summary: "Tri-modal breast cancer classifier on VinDr-Mammo — fuses mammography images, radiomics and clinical data via cross-attention, with Grad-CAM++ and SHAP explainability.",
      order: 0.1,
    },
  },
  {
    title: "Plant Disease Recognition Across Three Datasets",
    category: "research",
    description:
      "Cross-domain generalization study: a ConvNeXt-Small trained jointly on three leaf-disease datasets (43 classes) and evaluated on laboratory, orchard and coffee-farm images — 99.33% Macro-F1 in-domain and 91.55% on an unseen coffee dataset, across 230 documented training runs.",
    tags: ["PyTorch", "Computer Vision", "ConvNeXt", "Research"],
    image: null,
    icon: "chart",
    color: ["#10b981", "#0ea5e9"],
    github: "https://github.com/NoorAbdullah02/plant-disease-three-datasets",
    demo: null,
    cv: {
      title: "Plant Disease Recognition (3 Datasets)",
      tech: "PyTorch · Computer Vision",
      summary: "Cross-domain leaf-disease classifier (ConvNeXt-Small, 43 classes) evaluated on lab, orchard and coffee-farm images — 99.33% Macro-F1 in-domain, 91.55% on an unseen coffee dataset.",
      order: 0.2,
    },
  },
  {
    title: "AI Cyber Attack Prediction Engine",
    category: "software",
    description:
      "End-to-end machine-learning pipeline and security dashboard for network-traffic threat analysis. An XGBoost model scores risk and classifies traffic flows as high- or low-risk, served through a FastAPI backend with a React monitoring dashboard.",
    tags: ["Python", "XGBoost", "FastAPI", "Cyber Security"],
    image: null,
    icon: "shield",
    color: ["#f59e0b", "#ef4444"],
    github: "https://github.com/NoorAbdullah02/AI-Cyber-Attack-Prediction",
    demo: null,
    cv: {
      title: "AI Cyber Attack Prediction Engine",
      tech: "Python · XGBoost · FastAPI",
      summary: "ML pipeline and dashboard for network-traffic threat analysis — an XGBoost model scores risk and classifies flows as high- or low-risk.",
      order: 3,
    },
  },
  {
    title: "City Traffic Management System 🚦",
    category: "software",
    description:
      "Simulates city traffic incidents using graph-based data structures for intersections and roads. Implements Dijkstra's algorithm and BFS for shortest-path routing, real-time congestion analysis and dynamic incident handling.",
    tags: ["Python", "Dijkstra", "BFS", "Graphs"],
    image: "/images/traffic3.png",
    github: "https://github.com/NoorAbdullah02/TrafficRoutingSystem",
    demo: null,
    cv: { title: "City Traffic Management System", tech: "Python", summary: "Graph-based city traffic simulation using Dijkstra's algorithm and BFS for shortest-path routing, real-time congestion analysis and dynamic incident handling.", order: 4 },
  },
  {
    title: "DIY Handheld Gaming Console",
    category: "hardware",
    description:
      "A DIY handheld console built around an ATmega328P microcontroller, an I2C OLED display and tactile push buttons, all assembled on a perfboard. Game logic written in C via the Arduino IDE, mimicking retro side-scrollers like Flappy Bird.",
    tags: ["C", "Arduino", "Embedded", "OLED"],
    image: "/images/DLD1.webp",
    github: "https://github.com/NoorAbdullah02/DLDProject",
    demo: null,
  },
  {
    title: "Elegant Calculator (Python + Tkinter)",
    category: "software",
    description:
      "My first Python application, built with the Tkinter GUI library. Supports arithmetic operations, squares, percentages, constants like π, plus Clear-All and Undo utilities — wrapped in a sleek, modern interface.",
    tags: ["Python", "Tkinter", "GUI"],
    image: "/images/CalaulatorProject/cal.jpg",
    github: "https://github.com/NoorAbdullah02/1st-project/tree/main/Calculato_Project",
    demo: null,
  },
];

export const stats = [
  { label: "Research Papers", value: paperCount },
  { label: "As First Author", value: acceptedPapers.filter(isFirstAuthor).length },
  { label: "Live Research Demos", value: research.filter((p) => p.demo).length },
  { label: "Projects Built", value: featuredProjects.length },
];

export const services = [
  {
    icon: "activity",
    title: "Machine Learning & Research",
    description:
      "PyTorch models for medical imaging and clinical data — leakage-aware evaluation, Grad-CAM/SHAP explainability and results that reproduce.",
  },
  {
    icon: "app",
    title: "Full-Stack Development",
    description:
      "React frontends on Node/Express and PostgreSQL backends — auth, dashboards, APIs and deployment, built end to end.",
  },
  {
    icon: "code",
    title: "Competitive Programming",
    description:
      "Algorithmic problem solving in C/C++ — data structures, graph algorithms, dynamic programming and contest-style optimisation.",
  },
  {
    icon: "cpu",
    title: "Embedded Systems & IoT",
    description:
      "Microcontroller-based hardware — sensors, displays and interactive devices built from the ground up, from schematic to firmware.",
  },
];

// "three accepted full research papers (IEEE CSDE 2026) and one accepted poster (ISRC 2026)"
const describePapers = (list, one, many) => {
  if (!list.length) return null;
  const venues = [...new Set(list.map((p) => p.series))].join(", ");
  return `${countWord(list.length)} accepted ${list.length === 1 ? one : many} (${venues})`;
};
const isPoster = (p) => /poster/i.test(p.cvType || p.type);
const paperSummary = [
  describePapers(acceptedPapers.filter((p) => !isPoster(p)), "full research paper", "full research papers"),
  describePapers(acceptedPapers.filter(isPoster), "poster", "posters"),
].filter(Boolean).join(" and ");

export const cv = {
  role: "ML Researcher · Full-Stack Developer · Competitive Programmer",
  summary:
    `Final-year Information and Communication Engineering student at BAUET with ${paperSummary}. Experienced in building explainable machine-learning models with PyTorch and full-stack applications with React, Node.js and PostgreSQL. ICPC Dhaka Regional contestant.`,
  interests: ["Medical image analysis", "Deep learning", "Explainable AI"],
  extraFields: ["Algorithms"],
  maxProjects: 5,
  extraProjects: [
    {
      title: "Personal Portfolio Platform",
      tech: "React · Express · PostgreSQL",
      summary: "Full-stack portfolio with an interactive 3D interface, an AI assistant that answers questions about my work, visitor analytics and an admin inbox with email replies.",
      github: "https://github.com/NoorAbdullah02/Noor-s-Portfolio",
      order: 5,
    },
  ],
};
