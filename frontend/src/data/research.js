// Add a new paper to the `papers` list below. Counts, the home section, the research
// page, news, filters, achievements, the CV and the chatbot all follow from this file.
// See docs/adding-a-paper.md for what each field does.

// Any order works: the list is sorted newest first below.
const papers = [
  {
    key: "abdullah2026breastmnist",
    series: "IEEE CSDE 2026",
    year: 2026,
    shortTitle: "BreastMNIST ultrasound paper",
    acceptedOn: "2026-09-03",
    demoTitle: "Breast ultrasound classifier",
    demoText: "Upload a scan and see how three models read it.",
    summary: "Three different network families vote on breast-ultrasound images, tested across five random seeds with paired significance tests.",
    metric: { value: "0.954", label: "mean ROC-AUC" },
    image: "/images/case-studies/breastmnist-site.webp",
    booktitle: "IEEE Asia-Pacific Conference on Computer Science and Data Engineering (CSDE 2026)",
    caseStudy: "breastmnist-ensemble",
    code: "https://github.com/NoorAbdullah02/BrestMinist",
    demo: "https://breastmnist-csde2026.vercel.app",
    certificate: "/certificates/ieee-csde-2026-breastmnist.pdf",
    title: "Ensemble Deep Learning with Test-Time Augmentation for Breast Ultrasound Classification on BreastMNIST",
    venue: "IEEE CSDE 2026",
    type: "Full Research Paper",
    status: "Presented (November 2026)",
    authors: "Sheikh Noor Abdullah, Farah Ulfat Urmi, Mysha Ibnat Mourin, Mehejabin Tabassum Lamia, Md. Rashed Nizam, A.B.M. Kabir Hossain",
  },
  {
    key: "tabassum2026icu",
    series: "IEEE CSDE 2026",
    year: 2026,
    shortTitle: "ICU mortality prediction paper",
    acceptedOn: "2026-09-01",
    summary: "Explainable ensemble machine learning for predicting mortality among critically ill ICU patients.",
    booktitle: "IEEE Asia-Pacific Conference on Computer Science and Data Engineering (CSDE 2026)",
    certificate: "/certificates/ieee-csde-2026-icu-mortality.pdf",
    title: "An Explainable Ensemble Machine-Learning Framework for Predicting ICU Mortality in Critically Ill Patients",
    venue: "IEEE CSDE 2026",
    type: "Full Research Paper",
    status: "Presented (November 2026)",
    authors: "Arnika Tabassum, Sheikh Noor Abdullah, Mst Rabeya Khatun Rikta, Md. Arafat Hossain, A.B.M. Kabir Hossain, Mursheda Nusrat Della",
  },
  {
    key: "abdullah2026miniddsm",
    series: "IEEE CSDE 2026",
    year: 2026,
    shortTitle: "Mini-DDSM mammography paper",
    acceptedOn: "2026-08-15",
    demoTitle: "Mammogram classifier",
    demoText: "Both models run on your own device, so the image never leaves it.",
    summary: "A two-backbone mammogram ensemble, evaluated so that no patient appears in both training and test data.",
    metric: { value: "0.891", label: "patient-level ROC-AUC" },
    image: "/images/case-studies/mini-ddsm-site.webp",
    caseStudy: "mini-ddsm",
    code: "https://github.com/NoorAbdullah02/MINI_DDSM",
    demo: "https://mini-ddsm.vercel.app",
    booktitle: "IEEE Asia-Pacific Conference on Computer Science and Data Engineering (CSDE 2026)",
    certificate: "/certificates/ieee-csde-2026-mini-ddsm.pdf",
    title: "Multi-Backbone Ensemble Learning for Robust Breast Cancer Classification on the Mini-DDSM Mammography Dataset",
    venue: "IEEE CSDE 2026",
    type: "Full Research Paper",
    status: "Presented (November 2026)",
    authors: "Sheikh Noor Abdullah, Nafis Shahriar, Mehejabin Tabassum Lamia, Mysha Ibnat Mourin, Farah Ulfat Urmi, A.B.M. Kabir Hossain",
  },
  {
    key: "abdullah2026gallstone",
    series: "ISRC 2026",
    year: 2026,
    shortTitle: "Gallstone disease study",
    demoTitle: "Gallstone risk predictor",
    demoText: "Enter clinical and lab values and see the estimated risk.",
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

// How the studies are evaluated, shown on the home and research pages.
export const PRACTICES = [
  { title: "No leakage", text: "Patients are grouped in Mini-DDSM, and preprocessing stays inside training folds in the gallstone study." },
  { title: "More than one run", text: "BreastMNIST is reported over five seeds and Mini-DDSM over three, with the spread shown." },
  { title: "Honest limits", text: "Where a gain is not statistically significant or a result is exploratory, the page says so." },
];

// By acceptance date; papers without one go after the dated papers of the same year.
const sortKey = (p) => p.acceptedOn || `${p.year}-00-00`;
export const research = [...papers].sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

export const researchInterests = [
  "Medical image analysis",
  "Explainable AI",
  "Leakage-aware evaluation",
  "Ensemble learning",
  "Clinical data modelling",
  "Cross-domain generalization",
  "Bangla language processing",
  "Agricultural computer vision",
  "AI in education",
  "Cyber security",
];

const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const countWord = (n) => WORDS[n] ?? String(n);
// Accepted, presented at the conference, or published — all count as confirmed work.
export const isAccepted = (paper) => /^(accepted|presented|published)/i.test(paper.status);
export const acceptedPapers = research.filter(isAccepted);
export const isFirstAuthor = (paper) => paper.authors.startsWith("Sheikh Noor Abdullah");

// Where "Sheikh Noor Abdullah" falls in the author list (1 = first author), or 0 if not listed.
export const authorRank = (paper) => paper.authors.split(", ").findIndex((n) => n.startsWith("Sheikh Noor Abdullah")) + 1;
export const ordinal = (n) => {
  const tens = n % 100;
  const suffix = tens >= 11 && tens <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th";
  return `${n}${suffix}`;
};

// A paper with a "journal" field is a journal article; anything else is a conference paper.
export const kindOf = (paper) => (paper.journal ? "Journal" : "Conference");
export const KINDS = ["Journal", "Conference"].filter((kind) => research.some((p) => kindOf(p) === kind));

// Conferences or journals, the one with the most accepted papers first.
export const series = [...new Set(research.map((p) => p.series))]
  .map((name) => ({ name, count: acceptedPapers.filter((p) => p.series === name).length }))
  .sort((a, b) => b.count - a.count);

export const news = research
  .filter((p) => p.acceptedOn)
  .slice(0, 4)
  .map((p) => ({
    date: `${MONTHS[Number(p.acceptedOn.slice(5, 7)) - 1]} ${p.acceptedOn.slice(0, 4)}`,
    text: `${p.shortTitle} accepted at ${p.series}`,
  }));
