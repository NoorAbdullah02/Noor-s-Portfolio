export function toBibtex(paper) {
  const authors = paper.authors.replace(/ et al\.?$/, ", others").split(", ").join(" and ");
  return [
    `@inproceedings{${paper.key},`,
    `  title     = {${paper.title}},`,
    `  author    = {${authors}},`,
    `  booktitle = {${paper.booktitle}},`,
    `  year      = {${paper.year}},`,
    `  note      = {${paper.status.replace(/\s*\(.*\)$/, "")}}`,
    `}`,
  ].join("\n");
}
