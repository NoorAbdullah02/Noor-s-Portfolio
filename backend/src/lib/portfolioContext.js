import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { getRepos } from "../routes/github.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataFile = (name) => pathToFileURL(path.join(__dirname, "../../../frontend/src/data", name)).href;

let dataPromise;
const loadData = () => (dataPromise ??= Promise.all([
  import(dataFile("portfolioData.js")),
  import(dataFile("research.js")),
  import(dataFile("caseStudies.js")),
]).then(([data, research, studies]) => ({ ...data, researchInterests: research.researchInterests, caseStudies: studies.caseStudies })).catch((err) => {
  console.error("Couldn't load portfolio data for the AI assistant:", err.message);
  dataPromise = undefined;
  return null;
}));

const SITE = (process.env.SITE_URL || "https://noor.is-a.dev").replace(/\/+$/, "");

// How each case-study project works and what it measured.
function describeCaseStudies(studies) {
  return section("Case study details", Object.entries(studies || {}).map(([slug, s]) => [
    `- ${s.project} (${SITE}/projects/${slug})`,
    s.problem && `  Problem: ${clean(s.problem)}`,
    s.pipeline && `  Steps: ${s.pipeline.map((step) => `${step.title}: ${clean(step.text)}`).join("; ")}`,
    s.table && `  Results (${clean(s.table.caption)}; ${s.table.head.join(" / ")}): ${s.table.rows.slice(0, 2).map((row) => row.join(" / ")).join("; ")}`,
    s.highlights && `  ${s.highlights.title}: ${s.highlights.items.map(clean).join("; ")}`,
  ].filter(Boolean).join("\n")));
}

const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const section = (title, lines) => (lines.length ? `\n## ${title}\n${lines.join("\n")}` : "");

function describePortfolio(d) {
  const p = d.profile || {};
  return [
    `# ${p.name}`,
    p.tagline && `Tagline: ${p.tagline}`,
    p.roles?.length && `Roles: ${p.roles.join(", ")}`,
    p.location && `Location: ${p.location}`,
    p.email && `Email: ${p.email}${p.altEmail ? ` (alternate: ${p.altEmail})` : ""}`,
    p.phones?.length && `Phone: ${p.phones.join(", ")}`,
    p.social && `Links: ${Object.entries(p.social).map(([k, v]) => `${k}: ${v}`).join(" | ")}`,
    p.resumeUrl && `CV / résumé (PDF): visitors can download it with the "Résumé" button on this page${process.env.SITE_URL ? ` or at ${process.env.SITE_URL.replace(/\/+$/, "")}${p.resumeUrl}` : ""}`,
    p.summary && `Summary: ${clean(p.summary)}`,
    ...(p.about || []).map((a) => `About: ${clean(a)}`),
    section("Stats", (d.stats || []).map((s) => `- ${s.label}: ${s.value}`)),
    section("Research interests", (d.researchInterests || []).map((x) => `- ${typeof x === "string" ? x : clean(x.title || x.name || JSON.stringify(x))}`)),
    section("Skills", (d.skills || []).map((s) => `- ${s.name} (${s.category})`)),
    section("Education", (d.education || []).map((e) => `- ${e.title} — ${e.place} (${e.time})${e.cgpa ? `, CGPA ${e.cgpa}` : ""}`)),
    section("Experience", (d.experience || []).map((e) => `- ${e.title} — ${e.place} (${e.time})`)),
    section("Research papers", (d.research || []).map((r, i) => [
      `${i + 1}. "${r.title}" — ${r.venue}; ${r.type}; ${r.status}; Authors: ${r.authors}`,
      r.summary && `   About: ${clean(r.summary)}`,
      r.metric && `   Result: ${r.metric.value} ${r.metric.label}`,
      r.demo && `   Live demo: ${r.demo}`,
      r.caseStudy && `   Case study: ${SITE}/projects/${r.caseStudy}`,
    ].filter(Boolean).join("\n"))),
    section("Achievements", (d.achievements || []).map((a) => `- ${a.title.replace(/[^\p{L}\p{N}\s—\-:().,&']/gu, "").trim()}: ${clean(a.description)}`)),
    section("Featured projects", (d.featuredProjects || []).map((f) =>
      `- ${f.title}: ${clean(f.description)} [${(f.tags || []).join(", ")}]${f.github ? ` Code: ${f.github}` : ""}${f.demo ? ` Demo: ${f.demo}` : ""}`)),
    section("Services offered", (d.services || []).map((s) => `- ${s.title}: ${clean(s.description)}`)),
    describeCaseStudies(d.caseStudies),
  ].filter(Boolean).join("\n");
}

function describeRepos(repos) {
  return section("Public GitHub repositories (live, github.com/NoorAbdullah02/<name>)", repos.slice(0, 10).map((r) =>
    `- ${r.name}${r.language ? ` (${r.language})` : ""}${r.description ? `: ${clean(r.description).slice(0, 90)}` : ""}`));
}

export async function portfolioFacts() {
  const data = await loadData();
  return data ? describePortfolio(data) : "";
}

const RULES = `
## How to answer
- You are the friendly AI assistant on Noor's portfolio website. Speak about Noor in the third person ("Noor", "he").
- For anything about Noor, use ONLY the facts above. If something isn't covered, say you don't have that detail and suggest contacting Noor via the contact form or email. Never invent facts, dates, grades or numbers.
- General questions (machine learning, programming, electronics, study advice and the like) are welcome too: answer them correctly and briefly from general knowledge, and connect to Noor's work only when it really fits. Never present general knowledge as something Noor did.
- Decline harmful requests politely. You cannot send messages or change anything on the website.
- Each paper and project is separate. When describing one, use only its own entry: never carry a method, step or number over from another one, and never add steps that are not listed for it. When explaining how something works, restate the listed steps in plain words and do not fill gaps with how such things are usually done.
- Answer the question that was asked first, then add only what helps.
- Default to short answers (2–5 sentences or a compact bullet list). If the visitor asks for everything / full details / a complete overview, give a complete, well-organised answer with short headings and bullets.
- When asked about research, list all papers with their venue.
- Whenever your answer lists or describes Noor's projects or repositories (not for general questions), end it with this exact line on its own: "See all of Noor's projects on GitHub: https://github.com/NoorAbdullah02"
- You may use **bold**, *italic* and "- " bullet lists. Include links as plain URLs.
- For hiring or collaboration, point to the contact form on this page or the email.
- Reply in the same language the visitor writes in (English, Bengali, or Banglish).
- After the answer, add these two machine-read lines (the website turns them into buttons, so never mention them):
GOTO: one of about, skills, research, projects, github, contact, or none — the page section most relevant to the answer
FOLLOWUPS: two short follow-up questions the visitor might ask next, written in the same language and script as their latest message (English question → English follow-ups), separated by " | "`;

export async function buildSystemPrompt() {
  const data = await loadData();
  if (!data) {
    return `You are the AI assistant on Sheikh Noor Abdullah's portfolio. Portfolio details are temporarily unavailable — answer briefly and suggest using the contact form.${RULES}`;
  }

  let repos = "";
  if (data.profile?.githubUsername) {
    try {
      repos = describeRepos(await getRepos(data.profile.githubUsername));
    } catch { /* GitHub unavailable — answer from portfolio data alone */ }
  }

  return `Below is everything published on Sheikh Noor Abdullah's portfolio website. Today's date: ${new Date().toDateString()}.\n\n${describePortfolio(data)}${repos}\n${RULES}`;
}
