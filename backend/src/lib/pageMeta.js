// Every route is served by the same index.html, so give each standalone page its own
// title, description, canonical URL, share preview and structured data.
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../frontend/src/data");
const load = (file) => import(pathToFileURL(path.join(dataDir, file)).href);

const SITE = "https://noor.is-a.dev";

const escapeHtml = (value) =>
  String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

async function buildPages() {
  const [{ profile, research, featuredProjects }, { caseStudies }] = await Promise.all([
    load("portfolioData.js"),
    load("caseStudies.js"),
  ]);
  const name = profile.name;
  const pages = new Map();

  pages.set("/research", {
    title: `Research — ${name}`,
    description: `${research.filter((r) => /^(accepted|published)/i.test(r.status)).length} accepted papers on machine learning for medical data by ${name}, with case studies, code, live demos and BibTeX.`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": research.map((paper) => ({
        "@type": "ScholarlyArticle",
        headline: paper.title,
        author: paper.authors.split(", ").map((author) => ({ "@type": "Person", name: author })),
        description: paper.summary,
        url: paper.caseStudy ? `${SITE}/projects/${paper.caseStudy}` : `${SITE}/research`,
      })),
    },
  });

  pages.set("/cv", {
    title: `${name} — CV`,
    description: `Curriculum vitae of ${name}: publications, projects, skills and achievements.`,
  });

  for (const [slug, study] of Object.entries(caseStudies)) {
    const project = featuredProjects.find((p) => p.title === study.project);
    pages.set(`/projects/${slug}`, {
      title: `${study.project} — ${name}`,
      description: study.lead,
      image: project?.image ? SITE + project.image : undefined,
    });
  }
  return pages;
}

function apply(html, route, page) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = SITE + route;
  const setContent = (source, attr, value) =>
    source.replace(new RegExp(`(<meta ${attr} content=")[^"]*(")`), (_, a, b) => a + value + b);

  let out = html
    .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, (_, a, b) => a + url + b);
  out = setContent(out, 'name="description"', description);
  out = setContent(out, 'property="og:url"', url);
  out = setContent(out, 'property="og:title"', title);
  out = setContent(out, 'property="og:description"', description);
  out = setContent(out, 'name="twitter:title"', title);
  out = setContent(out, 'name="twitter:description"', description);

  if (page.image) {
    out = setContent(out, 'property="og:image"', escapeHtml(page.image));
    out = setContent(out, 'name="twitter:image"', escapeHtml(page.image));
    out = setContent(out, 'property="og:image:alt"', title);
    // The size tags describe the default cover, not this image.
    out = out.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, "");
  }
  if (page.jsonLd) {
    const json = JSON.stringify(page.jsonLd).replace(/</g, "\\u003c");
    out = out.replace("</head>", () => `<script type="application/ld+json">${json}</script>\n</head>`);
  }
  return out;
}

// Returns a function giving the HTML for a path, or null when the default page applies.
export async function createPageRenderer(template) {
  const pages = await buildPages();
  const rendered = new Map([...pages].map(([route, page]) => [route, apply(template, route, page)]));
  return (pathname) => rendered.get(pathname.replace(/\/+$/, "")) ?? null;
}
