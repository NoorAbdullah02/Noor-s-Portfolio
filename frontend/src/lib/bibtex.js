export function toBibtex(paper) {
  const authors = paper.authors.replace(/ et al\.?$/, ", others").split(", ").join(" and ");
  return [
    `@inproceedings{${paper.key},`,
    `  title     = {${paper.title}},`,
    `  author    = {${authors}},`,
    `  booktitle = {${paper.booktitle}},`,
    `  year      = {2026},`,
    `  note      = {Accepted}`,
    `}`,
  ].join("\n");
}
