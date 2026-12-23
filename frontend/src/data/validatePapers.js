// Catches mistakes in a new paper entry at build time, so a broken entry never goes live.
import { existsSync } from "fs";

const REQUIRED = ["key", "series", "year", "shortTitle", "status", "title", "authors", "venue", "type", "summary"];

export function validatePapers(papers, caseStudies, publicDir) {
  const problems = [];
  const keys = new Set();

  papers.forEach((paper, i) => {
    const name = paper.key || `paper number ${i + 1}`;
    const report = (message) => problems.push(`${name}: ${message}`);

    REQUIRED.filter((field) => !paper[field]).forEach((field) => report(`"${field}" is missing`));
    if (!paper.booktitle && !paper.journal) report(`add "booktitle" (conference) or "journal"`);
    if (paper.booktitle && paper.journal) report(`use either "booktitle" or "journal", not both`);
    if (keys.has(paper.key)) report("this key is already used by another paper");
    keys.add(paper.key);

    const date = paper.acceptedOn;
    if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)))) report(`"acceptedOn" must look like 2027-03-15`);
    if (paper.image && !existsSync(publicDir + paper.image)) report(`image not found: public${paper.image}`);
    if (paper.caseStudy && !caseStudies[paper.caseStudy]) report(`no case study named "${paper.caseStudy}" in caseStudies.js`);
    if (paper.demoTitle && !(paper.demo && paper.demoText && paper.caseStudy)) report(`"demoTitle" also needs "demo", "demoText" and "caseStudy"`);
    if (paper.metric && !(paper.metric.value && paper.metric.label)) report(`"metric" needs both "value" and "label"`);
    for (const field of ["code", "demo"]) {
      if (paper[field] && !paper[field].startsWith("https://")) report(`"${field}" must start with https://`);
    }
  });

  if (problems.length) throw new Error(`Fix these entries in src/data/research.js:\n  ${problems.join("\n  ")}`);
}
