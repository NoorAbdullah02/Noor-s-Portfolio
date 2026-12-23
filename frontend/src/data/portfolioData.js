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
    "Final-year ICE student at BAUET and machine-learning researcher with four accepted papers — I build explainable ML systems and ship full-stack products people can actually use.",
  aboutLead: "I turn hard problems into working software — from contest algorithms to machine-learning research and embedded hardware.",
  aboutHighlight: "working software",
  focus: ["Competitive programming", "Machine-learning research", "Embedded systems & IoT", "Software development"],
  highlights: [
    { value: "4", label: "Research papers accepted" },
    { value: "ICPC", label: "Dhaka Regional contestant" },
    { value: "#1", label: "RoboSpark champion" },
  ],
  summary:
    "I am a competitive programmer with a knack for problem-solving and coding. I have experience with multiple programming languages, including C, C++, Java, Python, and others. Currently, I am a BSc student at the Bangladesh Army University of Engineering and Technology. Last year, I had the opportunity to participate in the ICPC Dhaka Regional Contest, which was an incredible experience that allowed me to gain a wealth of knowledge and sharpen my skills.",
  about: [
    "I'm a final-year ICE student at BAUET who splits his time between competitive programming and machine-learning research. I've competed at the ICPC Dhaka Regional, and my medical-imaging and clinical-data work has produced four accepted papers (three at IEEE CSDE 2026, one at ISRC 2026).",
    "I also like building things you can hold: I won RoboSpark with an embedded-systems build, and I've made microcontroller projects like a handheld console on an ATmega328P. Day to day I work in C++, Python and React, and I care about models that are explainable and results that are evaluated honestly.",
  ],
  location: "Natore, Bangladesh",
  email: "sheikhnoorabdullah02@gmail.com",
  altEmail: "noor50abdullah@gmail.com",
  phones: ["01748269350", "01518750221"],
  avatar: "/images/MainPhoto.webp",
  aboutImage: "/images/main.webp",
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
    time: "2022 — 2026",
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

export const achievements = [
  {
    title: "ICPC Dhaka Regional Contest",
    description:
      "Participated in the International Collegiate Programming Contest (ICPC) Dhaka Regional, competing against top university teams in algorithmic problem solving.",
    image: "/images/ICPC1.webp",
    cv: "ICPC Dhaka Regional — contestant",
  },
  {
    title: "3 Papers — IEEE CSDE 2026",
    description:
      "Three full research papers accepted at IEEE CSDE 2026: Breast Ultrasound Classification (BreastMNIST), ICU Mortality Prediction with Explainable ML, and Multi-Backbone Breast Cancer Classification on Mini-DDSM. All accepted as Full Research Papers.",
    image: null,
    icon: "paper",
    color: ["#0ea5e9", "#2563eb"],
  },
  {
    title: "Research Paper — ISRC 2026",
    description:
      "Paper accepted at the 2nd International Student Research Conference (ISRC 2026) by Dhaka University Research Society. Title: Predicting Gallstone Disease from Clinical and Laboratory Data — A Leakage-Aware ML Evaluation. Track: CS, AI & Data Science. Poster Presentation.",
    image: null,
    icon: "paper",
    color: ["#4f46e5", "#9333ea"],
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
    color: ["#0ea5e9", "#6366f1"],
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
];

export const research = [
  {
    key: "abdullah2026breastmnist",
    summary: "Three different network families vote on breast-ultrasound images, tested across five random seeds with paired significance tests.",
    metric: { value: "0.954", label: "mean ROC-AUC" },
    image: "/images/case-studies/breastmnist-site.webp",
    booktitle: "IEEE Asia-Pacific Conference on Computer Science and Data Engineering (CSDE 2026)",
    caseStudy: "breastmnist-ensemble",
    code: "https://github.com/NoorAbdullah02/BrestMinist",
    demo: "https://breastmnist-csde2026.vercel.app",
    title: "Ensemble Deep Learning with Test-Time Augmentation for Breast Ultrasound Classification on BreastMNIST",
    venue: "IEEE CSDE 2026",
    type: "Full Research Paper",
    status: "Accepted (September 3, 2026)",
    authors: "Sheikh Noor Abdullah, Farah Ulfat Urmi, Mysha Ibnat Mourin, Mehejabin Tabassum Lamia, Md. Rashed Nizam, A.B.M. Kabir Hossain",
  },
  {
    key: "tabassum2026icu",
    summary: "Explainable ensemble machine learning for predicting mortality among critically ill ICU patients.",
    booktitle: "IEEE Asia-Pacific Conference on Computer Science and Data Engineering (CSDE 2026)",
    title: "An Explainable Ensemble Machine-Learning Framework for Predicting ICU Mortality in Critically Ill Patients",
    venue: "IEEE CSDE 2026",
    type: "Full Research Paper",
    status: "Accepted (September 1, 2026)",
    authors: "Arnika Tabassum, Sheikh Noor Abdullah, Mst Rabeya Khatun Rikta, Md. Arafat Hossain, A.B.M. Kabir Hossain, Mursheda Nusrat Della",
  },
  {
    key: "abdullah2026miniddsm",
    summary: "A two-backbone mammogram ensemble, evaluated so that no patient appears in both training and test data.",
    metric: { value: "0.891", label: "patient-level ROC-AUC" },
    image: "/images/case-studies/mini-ddsm-site.webp",
    caseStudy: "mini-ddsm",
    code: "https://github.com/NoorAbdullah02/MINI_DDSM",
    demo: "https://mini-ddsm.vercel.app",
    booktitle: "IEEE Asia-Pacific Conference on Computer Science and Data Engineering (CSDE 2026)",
    title: "Multi-Backbone Ensemble Learning for Robust Breast Cancer Classification on the Mini-DDSM Mammography Dataset",
    venue: "IEEE CSDE 2026",
    type: "Full Research Paper",
    status: "Accepted (August 15, 2026)",
    authors: "Sheikh Noor Abdullah, Nafis Shahriar, Mehejabin Tabassum Lamia, Mysha Ibnat Mourin, Farah Ulfat Urmi, A.B.M. Kabir Hossain",
  },
  {
    key: "abdullah2026gallstone",
    summary: "Gallstone prediction from clinical and laboratory data, with every preprocessing step kept inside the training folds.",
    metric: { value: "0.890", label: "outer-fold ROC-AUC" },
    image: "/images/case-studies/gallstone-site.webp",
    caseStudy: "gallstone-risk",
    code: "https://github.com/NoorAbdullah02/gallstone-risk-study",
    demo: "https://gallstone-risk.onrender.com",
    booktitle: "2nd International Student Research Conference (ISRC 2026)",
    title: "Predicting Gallstone Disease from Clinical and Laboratory Data: A Leakage-Aware Machine Learning Evaluation",
    venue: "2nd International Student Research Conference (ISRC 2026), Dhaka University Research Society",
    type: "Poster Presentation — Track 1: Computer Science, AI & Data Science",
    status: "Accepted",
    authors: "Sheikh Noor Abdullah, Mabsurah Ahad Roja",
    cvVenue: "ISRC 2026, Dhaka University Research Society",
    cvType: "Poster Presentation",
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
    color: ["#4f46e5", "#0ea5e9"],
    github: "https://github.com/NoorAbdullah02/open-cloud-vault",
    demo: "https://drive.noor.is-a.dev",
    cv: {
      title: "Noor Drive — Personal Cloud Vault",
      tech: "Next.js 15 · Flutter · Telegram MTProto",
      summary: "Cross-platform personal cloud storage with zero server disk usage — Next.js 15 web app, Flutter Android client and desktop builds backed by Telegram MTProto.",
      order: 0,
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
    color: ["#9333ea", "#4f46e5"],
    github: "https://github.com/NoorAbdullah02/aisms",
    demo: null,
    cv: {
      title: "AISMS — AI Student Management System",
      tech: "React 19 · Express · PostgreSQL",
      summary: "Full-stack university management monorepo — role-based portals, attendance and grade automation, BDT fee accounting and dual-AI predictive analytics.",
      order: 0,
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
    color: ["#ef4444", "#ec4899"],
    github: "https://github.com/NoorAbdullah02/cancer",
    demo: null,
    cv: {
      title: "XAI-MedCrossNet++",
      tech: "PyTorch · Deep Learning",
      summary: "Tri-modal breast cancer classifier on VinDr-Mammo — fuses mammography images, radiomics and clinical data via cross-attention, with Grad-CAM++ and SHAP explainability.",
      order: 1,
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
      order: 2,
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
  { label: "Research Papers", value: 4 },
  { label: "Projects Built", value: featuredProjects.length },
  { label: "Years of Learning", value: 4 },
  { label: "Core Technologies", value: 12 },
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

export const cv = {
  role: "ML Researcher · Full-Stack Developer · Competitive Programmer",
  summary:
    "Final-year Information and Communication Engineering student at BAUET with four accepted conference papers on medical-data classification. Experienced in building explainable machine-learning models with PyTorch and full-stack applications with React, Node.js and PostgreSQL. ICPC Dhaka Regional contestant.",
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
