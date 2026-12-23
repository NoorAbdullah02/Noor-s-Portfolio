import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck, FiCopy, FiExternalLink, FiGithub } from "react-icons/fi";
import PageShell from "../components/PageShell";
import { research, profile } from "../data/portfolioData";
import { toBibtex } from "../lib/bibtex";

const linkClass = "inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary";

function Paper({ paper }) {
  const [copied, setCopied] = useState(null);
  const bibtex = toBibtex(paper);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <li className="rounded-2xl border border-border bg-white/90 p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">{paper.status}</span>
        <span className="text-muted">{paper.type}</span>
      </div>
      <h2 className="mt-3 text-base font-bold leading-snug">{paper.title}</h2>
      <p className="mt-2 text-sm text-muted">{paper.authors}</p>
      <p className="mt-1 text-sm font-medium text-primary">{paper.venue}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/50 pt-4">
        <button type="button" onClick={copy} className={linkClass} aria-live="polite">
          {copied ? <FiCheck size={15} /> : <FiCopy size={15} />}
          {copied === null ? "Copy BibTeX" : copied ? "Copied" : "Copy failed"}
        </button>
        {paper.caseStudy && (
          <Link to={`/projects/${paper.caseStudy}`} className={linkClass}>
            <FiArrowRight size={15} /> Case study
          </Link>
        )}
        {paper.code && (
          <a href={paper.code} target="_blank" rel="noreferrer" className={linkClass}>
            <FiGithub size={15} /> Code
          </a>
        )}
        {paper.demo && (
          <a href={paper.demo} target="_blank" rel="noreferrer" className={linkClass}>
            <FiExternalLink size={15} /> Live demo
          </a>
        )}
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted">Show BibTeX</summary>
        <pre className="mt-2 overflow-x-auto rounded-xl bg-surface p-3 font-mono text-xs">{bibtex}</pre>
      </details>
    </li>
  );
}

export default function Research() {
  return (
    <PageShell title="Research" back="/">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">Publications</p>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Research</h1>
      <p className="mt-4 leading-relaxed text-muted">
        {research.length} accepted papers on explainable and honestly evaluated machine learning for medical data.
      </p>
      <ul className="mt-8 space-y-4">
        {research.map((paper) => (
          <Paper key={paper.key} paper={paper} />
        ))}
      </ul>
      <p className="mt-8 text-center text-sm text-muted">
        Questions or collaboration:{" "}
        <a href={`mailto:${profile.email}`} className="font-semibold text-primary">{profile.email}</a>
      </p>
    </PageShell>
  );
}
