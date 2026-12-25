import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiAward, FiCheck, FiChevronLeft, FiChevronRight, FiCopy, FiEdit3, FiExternalLink, FiFileText, FiGithub, FiPlay } from "react-icons/fi";
import PageShell from "../components/PageShell";
import PaperVisual from "../components/PaperVisual";
import useScrollEffects from "../hooks/useScrollEffects";
import ResearchContact from "../components/ResearchContact";
import { profile } from "../data/portfolioData";
import { research, series, acceptedPapers, isAccepted, isFirstAuthor, authorRank, ordinal, kindOf, KINDS, PRACTICES } from "../data/research";
import LeakageLab from "../components/LeakageLab";
import { toBibtex } from "../lib/bibtex";

const linkClass = "inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-xs font-semibold text-text transition-colors hover:border-primary hover:text-primary";

const FILTERS = [
  { id: "all", label: "All", match: () => true },
  // Journal / Conference tabs appear once there is at least one of each.
  ...(KINDS.length > 1 ? KINDS.map((kind) => ({ id: kind, label: kind, match: (paper) => kindOf(paper) === kind })) : []),
  ...series.map(({ name }) => ({ id: name, label: name, match: (paper) => paper.series === name })),
];

const STATS = [
  { value: acceptedPapers.length, label: "accepted papers" },
  { value: series[0].count, label: `at ${series[0].name}` },
  { value: research.filter((p) => p.demo).length, label: "with a live demo" },
  { value: acceptedPapers.filter(isFirstAuthor).length, label: "as first author" },
];

// Same order as STATS.
const STAT_STYLES = [
  { Icon: FiFileText, tone: "bg-blue-100 text-blue-700" },
  { Icon: FiAward, tone: "bg-sky-100 text-sky-700" },
  { Icon: FiPlay, tone: "bg-sky-100 text-sky-700" },
  { Icon: FiEdit3, tone: "bg-amber-100 text-amber-700" },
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
      <div data-pan className="flex flex-col justify-center border-b border-border md:border-b-0 md:border-r">
        <PaperVisual paper={paper} className={paper.image ? "aspect-[5/3]" : "aspect-[5/3] md:aspect-auto md:min-h-52 md:flex-1"} />
        {paper.metric && (
          <p className="flex items-baseline gap-2 border-t border-border px-5 py-3">
            <strong className="text-2xl font-extrabold text-blue-700">{paper.metric.value}</strong>
            <span className="text-xs text-muted">{paper.metric.label}</span>
          </p>
        )}
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className={`rounded-full px-3 py-1 ${isAccepted(paper) ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{paper.status}</span>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">{kindOf(paper)}</span>
          {authorRank(paper) === 1 && <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-800">First author</span>}
          {authorRank(paper) > 1 && <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-700">{ordinal(authorRank(paper))} author</span>}
          <span className="text-muted">{paper.type}</span>
        </div>
        <h2 className="mt-3 text-lg font-bold leading-snug">{paper.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{paper.summary}</p>
        <p className="mt-3 text-sm text-muted"><Authors names={paper.authors} /></p>
        <p className="mt-1 text-sm font-medium text-blue-700">{paper.venue}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {paper.caseStudy && (
            <Link to={`/projects/${paper.caseStudy}`} className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-700 px-4 py-2 text-xs font-semibold text-white">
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
          {paper.certificate && (
            <a href={paper.certificate} target="_blank" rel="noreferrer" className={linkClass}>
              <FiAward size={13} /> Certificate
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

// Once there are more papers than this, the list breaks into pages.
const PAGE_SIZE = 6;

export default function Research() {
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const listTop = useRef(null);

  const filtered = research.filter(FILTERS.find((f) => f.id === filter).match);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const papers = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const effects = useScrollEffects(`${filter}-${current}`);

  const changeFilter = (id) => {
    setFilter(id);
    setPage(1);
  };
  const goTo = (p) => {
    setPage(p);
    listTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <PageShell title="Research" back="/#research" wide>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 px-5 py-10 text-center shadow-xl shadow-blue-950/10 sm:px-10 sm:py-14"
      >
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-sky-500" />
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-10 h-72 w-72 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#6366f1_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,#000,transparent_75%)]" />
        <div className="relative">
          <p className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 shadow-sm">
            Publications
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-text sm:text-6xl">Research</h1>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
            Machine learning for medical data, with the focus on <strong className="font-semibold text-blue-700">explainable models</strong> and results that are <strong className="font-semibold text-blue-700">evaluated honestly</strong>.
          </p>
          <dl className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {STATS.map((stat, i) => {
              const { Icon, tone } = STAT_STYLES[i];
              return (
                <div key={stat.label} className="flex flex-col items-center rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10 sm:p-5">
                  <span aria-hidden="true" className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
                    <Icon size={18} />
                  </span>
                  <dt className="order-last mt-1 text-xs font-medium text-muted">{stat.label}</dt>
                  <dd className="mt-3 text-4xl font-extrabold leading-none text-text">{stat.value}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </motion.div>

      <div ref={listTop} className="mt-8 flex flex-wrap gap-2 scroll-mt-24" role="group" aria-label="Filter papers">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => changeFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              filter === f.id ? "bg-blue-600 text-white shadow-md shadow-blue-600/25" : "border border-border bg-white text-muted hover:text-text"
            }`}
          >
            {f.label} <span className="opacity-60">{research.filter(f.match).length}</span>
          </button>
        ))}
      </div>

      <ul ref={effects} className="mt-6 space-y-6">
        {papers.map((paper) => (
          <Paper key={paper.key} paper={paper} />
        ))}
      </ul>

      {pageCount > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Research pages">
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 1}
            aria-label="Previous page"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-muted transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronLeft size={18} />
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => goTo(p)}
              aria-current={p === current ? "page" : undefined}
              className={`h-10 min-w-10 rounded-full px-3 text-sm font-semibold transition-colors ${
                p === current ? "bg-blue-600 text-white shadow-md shadow-blue-600/25" : "border border-border bg-white text-muted hover:text-text"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === pageCount}
            aria-label="Next page"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-muted transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronRight size={18} />
          </button>
        </nav>
      )}

      <h2 className="mt-14 text-xl font-bold">How I evaluate</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {PRACTICES.map((item, i) => (
          <div key={item.title} className="rounded-2xl border border-border bg-white/90 p-5">
            <span aria-hidden="true" className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 font-mono text-sm font-bold text-blue-600">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-sm font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </div>

      <LeakageLab />

      <ResearchContact />
    </PageShell>
  );
}
