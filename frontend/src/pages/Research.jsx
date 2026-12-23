import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiCopy, FiExternalLink, FiGithub, FiMail } from "react-icons/fi";
import PageShell from "../components/PageShell";
import PaperVisual from "../components/PaperVisual";
import { research, profile } from "../data/portfolioData";
import { toBibtex } from "../lib/bibtex";

const linkClass = "inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-xs font-semibold text-text transition-colors hover:border-primary hover:text-primary";

const isCsde = (paper) => paper.venue.includes("CSDE");
const FILTERS = [
  { id: "all", label: "All", match: () => true },
  { id: "csde", label: "IEEE CSDE 2026", match: isCsde },
  { id: "isrc", label: "ISRC 2026", match: (paper) => !isCsde(paper) },
];

const STATS = [
  { value: research.length, label: "accepted papers" },
  { value: research.filter(isCsde).length, label: "at IEEE CSDE 2026" },
  { value: research.filter((p) => p.demo).length, label: "with a live demo" },
  { value: research.filter((p) => p.authors.startsWith(profile.name)).length, label: "as first author" },
];

const PRACTICES = [
  { title: "No leakage", text: "Patients are grouped in Mini-DDSM, and preprocessing stays inside training folds in the gallstone study." },
  { title: "More than one run", text: "BreastMNIST is reported over five seeds and Mini-DDSM over three, with the spread shown." },
  { title: "Honest limits", text: "Where a gain is not statistically significant or a result is exploratory, the page says so." },
];

function Authors({ names }) {
  return names.split(", ").map((name, i) => (
    <span key={name}>
      {i > 0 && ", "}
      {name === profile.name ? <strong className="font-semibold text-text">{name}</strong> : name}
    </span>
  ));
}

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
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-3xl border border-border bg-white/90 transition-[box-shadow,border-color] duration-300 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 md:grid md:grid-cols-[320px_1fr]"
    >
      <div className="flex flex-col justify-center border-b border-border md:border-b-0 md:border-r">
        <PaperVisual paper={paper} className={paper.image ? "aspect-[5/3]" : "aspect-[5/3] md:aspect-auto md:min-h-52 md:flex-1"} />
        {paper.metric && (
          <p className="flex items-baseline gap-2 border-t border-border px-5 py-3">
            <strong className="text-gradient text-2xl font-extrabold">{paper.metric.value}</strong>
            <span className="text-xs text-muted">{paper.metric.label}</span>
          </p>
        )}
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">{paper.status}</span>
          <span className="text-muted">{paper.type}</span>
        </div>
        <h2 className="mt-3 text-lg font-bold leading-snug">{paper.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{paper.summary}</p>
        <p className="mt-3 text-sm text-muted"><Authors names={paper.authors} /></p>
        <p className="mt-1 text-sm font-medium text-primary">{paper.venue}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {paper.caseStudy && (
            <Link to={`/projects/${paper.caseStudy}`} className="inline-flex items-center gap-1.5 rounded-full bg-text px-4 py-2 text-xs font-semibold text-white">
              Case study <FiArrowRight size={13} />
            </Link>
          )}
          {paper.demo && (
            <a href={paper.demo} target="_blank" rel="noreferrer" className={linkClass}>
              <FiExternalLink size={13} /> Live demo
            </a>
          )}
          {paper.code && (
            <a href={paper.code} target="_blank" rel="noreferrer" className={linkClass}>
              <FiGithub size={13} /> Code
            </a>
          )}
          <button type="button" onClick={copy} className={linkClass} aria-live="polite">
            {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
            {copied === null ? "Copy BibTeX" : copied ? "Copied" : "Copy failed"}
          </button>
        </div>
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer text-xs text-muted">Show BibTeX</summary>
          <pre className="mt-2 max-w-full overflow-x-auto rounded-xl bg-surface p-3 font-mono text-xs">{bibtex}</pre>
        </details>
      </div>
    </motion.li>
  );
}

export default function Research() {
  const [filter, setFilter] = useState("all");
  const papers = research.filter(FILTERS.find((f) => f.id === filter).match);

  return (
    <PageShell title="Research" back="/#research" wide>
      <div className="relative overflow-hidden rounded-3xl bg-[#0b0b1a] px-6 py-10 text-white sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-primary/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-primary-2/30 blur-3xl" />
        <div className="relative">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Publications</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Research</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-white/70">
            Machine learning for medical data, with the focus on explainable models and results that are evaluated honestly.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse rounded-2xl border border-white/10 bg-white/5 p-4">
                <dt className="mt-1 text-xs text-white/60">{stat.label}</dt>
                <dd className="text-3xl font-extrabold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by venue">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              filter === f.id ? "bg-text text-white" : "border border-border bg-white text-muted hover:text-text"
            }`}
          >
            {f.label} <span className="opacity-60">{research.filter(f.match).length}</span>
          </button>
        ))}
      </div>

      <ul className="mt-6 space-y-6">
        {papers.map((paper) => (
          <Paper key={paper.key} paper={paper} />
        ))}
      </ul>

      <h2 className="mt-14 text-xl font-bold">How I evaluate</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {PRACTICES.map((item) => (
          <div key={item.title} className="rounded-2xl border border-border bg-white/90 p-5">
            <h3 className="text-sm font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-border bg-white/90 px-6 py-8 text-center">
        <p className="font-semibold">Questions or collaboration?</p>
        <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-text px-5 py-2.5 text-sm font-semibold text-white">
          <FiMail size={15} /> Email me
        </a>
      </div>
    </PageShell>
  );
}
