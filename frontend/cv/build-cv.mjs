// Builds the CV from src/data/portfolioData.js and renders it to public/Sheikh-Noor-Abdullah-CV.pdf.
// Usage: npm run cv
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "fs";
import { execFileSync } from "child_process";
import path from "path";
import os from "os";
import { fileURLToPath, pathToFileURL } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const data = await import(pathToFileURL(path.join(here, "../src/data/portfolioData.js")).href);
const { profile, education, experience, research, achievements, featuredProjects, skills, cv, leadershipCv } = data;

const htmlFile = path.join(here, "cv.html");
const pdfFile = path.join(here, "../public/Sheikh-Noor-Abdullah-CV.pdf");

const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const bare = (url) => String(url).replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");
const phone = (p) => (/^0\d{10}$/.test(p) ? `+880 ${p.slice(1, 5)}-${p.slice(5)}` : p);

const languages = skills.filter((s) => s.category === "language").map((s) => s.name);
const tools = skills.filter((s) => s.category === "tool").map((s) => s.name);
const fields = [...new Set([...(cv.extraFields || []), ...skills.filter((s) => s.category === "field").map((s) => s.name)])];

const projects = [
  ...featuredProjects.filter((p) => p.cv).map((p) => ({ ...p.cv, github: p.github, demo: p.demo })),
  ...(cv.extraProjects || []),
].sort((a, b) => (a.order ?? 99) - (b.order ?? 99)).slice(0, cv.maxProjects);

const cvAchievements = achievements.filter((a) => a.cv).map((a) => {
  const [title, ...rest] = a.cv.split(" — ");
  return { title, detail: rest.join(" — ") };
});

const boldName = (authors) => esc(authors).replace(esc(profile.name), `<b>${esc(profile.name)}</b>`);

const css = readFileSync(path.join(here, "cv.css"), "utf8");

const contactLink = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const contacts = [
  esc(profile.location),
  contactLink(`tel:${profile.phones[0]}`, phone(profile.phones[0])),
  contactLink(`mailto:${profile.email}`, profile.email),
];
const profiles = ["https://noor.is-a.dev/", profile.social.github, profile.social.linkedin].map((u) => contactLink(u, bare(u)));
const link = (href, label) => (href ? contactLink(href, label) : "");
const skillRow = (label, items) => `<div class="skill"><b>${label}:</b> ${esc(items.join(", "))}</div>`;
const section = (title, body) => `
  <section>
    <h2>${title}</h2>${body}
  </section>`;

// Journal articles and conference papers get their own lists once there are both.
const journals = research.filter((r) => r.journal);
const conferences = research.filter((r) => !r.journal);
const publicationList = (list) => `<ol>${list.map((r) => `
    <li><b>${esc(r.title)}.</b> ${r.authors && !/et al\.?$/.test(r.authors) ? `${boldName(r.authors)}. ` : ""}<i>${esc(r.cvVenue || r.journal || r.venue)}</i>, ${esc(r.cvType || r.type)} (${esc(r.status.replace(/\s*\(.*\)$/, "").toLowerCase())}).${[link(r.code, "Code"), link(r.demo, "Demo")].filter(Boolean).map((l) => ` ${l}`).join(" |")}</li>`).join("")}
  </ol>`;
const isPoster = (r) => /poster/i.test(r.cvType || r.type);
const groups = [
  ["Journal Articles", journals],
  ["Full Research Papers", conferences.filter((r) => !isPoster(r))],
  ["Poster Presentations", conferences.filter(isPoster)],
].filter(([, list]) => list.length);
const publications = groups.map(([title, list]) => `<h3>${title}</h3>${publicationList(list)}`).join("");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(profile.name)} — CV</title>
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;600;700&display=swap" rel="stylesheet">
<style>${css}</style>
</head>
<body>
<div class="page">
  <header>
    <div>
      <h1>${esc(profile.name)}</h1>
      <div class="role">${esc(cv.role)}</div>
      <div class="contacts">${contacts.join(" | ")}</div>
      <div class="contacts">${profiles.join(" | ")}</div>
    </div>
    <img class="photo" src="cv-photo.jpg" alt="${esc(profile.name)}">
  </header>
  ${section("Summary", `<p class="summary">${esc(cv.summary)}</p>`)}
  ${section("Research Interests", `<div>${esc(cv.interests.join(" · "))}</div>`)}
  ${section("Education", education.map((e) => `
    <div class="row"><span><b>${esc(e.title)}</b>, ${esc(e.place)}${e.cgpa ? `. CGPA: ${esc(e.cgpa)}` : ""}</span><span class="when">${esc(e.time)}</span></div>`).join(""))}
  ${section("Publications", publications)}
  ${experience.length ? section("Experience", experience.map((e) => `
    <div class="row"><span><b>${esc(e.title)}</b>, ${esc(e.place)}</span><span class="when">${esc(e.time.replace(/ Experience$/i, ""))}</span></div>`).join("")) : ""}
  ${section("Selected Projects", projects.map((p) => `
    <div class="item">
      <div class="row"><span><b>${esc(p.title)}</b> | <i>${esc(p.tech)}</i></span><span class="links">${[p.github && !p.github.includes("/tree/") ? link(p.github, "Code") : "", link(p.demo, "Demo")].filter(Boolean).join(" | ")}</span></div>
      <div>${esc(p.summary)}</div>
    </div>`).join(""))}
  ${section("Technical Skills", [skillRow("Languages", languages), skillRow("Frameworks and Tools", tools), skillRow("Areas", fields)].join(""))}
  ${section("Leadership", `<div><b>${esc(leadershipCv.org)}</b>: ${esc(leadershipCv.roles)}.</div>`)}
  ${section("Achievements", `<ul>${cvAchievements.map((a) => `
    <li><b>${esc(a.title)}</b>${a.detail ? `, ${esc(a.detail)}` : ""}</li>`).join("")}
  </ul>`)}
</div>
</body>
</html>
`;

writeFileSync(htmlFile, html);
console.log(`Wrote ${path.relative(process.cwd(), htmlFile)}`);

const edgeCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const browser = edgeCandidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Edge/Chrome found — open cv/cv.html in a browser and print it to PDF manually.");
  process.exit(1);
}

const profileDir = path.join(os.tmpdir(), "cv-render-profile");
if (!existsSync(profileDir)) mkdirSync(profileDir, { recursive: true });
execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  "--virtual-time-budget=10000",
  "--allow-file-access-from-files",
  `--user-data-dir=${profileDir}`,
  `--print-to-pdf=${pdfFile}`,
  pathToFileURL(htmlFile).href,
], { stdio: "ignore" });

const pngFile = path.join(here, "../public/Sheikh-Noor-Abdullah-CV.png");
execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--virtual-time-budget=10000",
  "--allow-file-access-from-files",
  `--user-data-dir=${profileDir}`,
  "--window-size=794,1123",
  "--force-device-scale-factor=1.6",
  `--screenshot=${pngFile}`,
  pathToFileURL(htmlFile).href,
], { stdio: "ignore" });
console.log(`Wrote ${path.relative(process.cwd(), pngFile)} — ${Math.round(readFileSync(pngFile).length / 1024)} KB preview`);

const pdf = readFileSync(pdfFile, "latin1");
const pages = (pdf.match(/\/Type\s*\/Page(?!s)/g) || []).length;
console.log(`Wrote ${path.relative(process.cwd(), pdfFile)} — ${pages} page${pages === 1 ? "" : "s"}, ${Math.round(pdf.length / 1024)} KB`);
if (pages > 1) console.warn("Warning: the CV no longer fits on one page — shorten some entries in portfolioData.js (cv fields).");
