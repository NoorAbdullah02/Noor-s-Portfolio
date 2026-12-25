import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiAward, FiChevronDown, FiExternalLink } from "react-icons/fi";
import Section, { SectionHeading } from "./Section";
import LeakageLab from "./LeakageLab";
import { research, researchInterests, news, acceptedPapers, kindOf, authorRank, ordinal, PRACTICES } from "../data/research";

// A small badge showing where Noor stands in the author list.
function AuthorBadge({ paper }) {
  const rank = authorRank(paper);
  if (rank === 1) return <span className="ml-2 inline-block rounded-full bg-amber-50 px-2 py-0.5 normal-case tracking-normal text-amber-800">First author</span>;
  if (rank > 1) return <span className="ml-2 inline-block rounded-full bg-sky-50 px-2 py-0.5 normal-case tracking-normal text-sky-700">{ordinal(rank)} author</span>;
  return null;
}

// The home page shows the newest few; the research page lists them all.
const HOME_COUNT = 4;

export default function ResearchSection() {
  // Only one paper is open at a time.
  const [open, setOpen] = useState(null);

  return (
    <Section id="research">
      <SectionHeading eyebrow="Publications" title="Research" subtitle={`${acceptedPapers.length} accepted papers on machine learning for medical data`} />

      <div className="mb-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-white/90 p-5 sm:p-6">
          <h3 className="text-sm font-bold text-text">Research interests</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {researchInterests.map((item) => (
              <li key={item} className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary">{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-white/90 p-5 sm:p-6">
          <h3 className="text-sm font-bold text-text">Latest</h3>
          <ul className="mt-3 space-y-2.5">
            {news.map((item) => (
              <li key={item.text} className="flex gap-3 text-sm">
                <span className="w-20 flex-shrink-0 font-mono text-xs font-semibold leading-5 text-primary">{item.date}</span>
                <span className="text-muted">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white/90">
        {research.slice(0, HOME_COUNT).map((paper, i) => {
          const isOpen = open === paper.key;
          return (
            <motion.li
              key={paper.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`border-l-4 transition-colors ${isOpen ? "border-l-blue-600 bg-blue-50/40" : "border-l-transparent hover:bg-blue-50/40"}`}
            >
              <h3>
                <button
                  type="button"
                  id={`paper-${paper.key}`}
                  aria-expanded={isOpen}
                  aria-controls={`paper-${paper.key}-details`}
                  onClick={() => setOpen(isOpen ? null : paper.key)}
                  className="flex w-full items-center gap-4 p-5 text-left sm:px-6"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {kindOf(paper)} · {paper.series} · {paper.cvType || paper.type}
                      <AuthorBadge paper={paper} />
                    </span>
                    <span className="mt-2 block text-base font-bold leading-snug text-text">{paper.title}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen ? "rotate-180 border-blue-600 bg-blue-600 text-white" : "border-border bg-white text-muted"}`}
                  >
                    <FiChevronDown size={18} />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`paper-${paper.key}-details`}
                    role="region"
                    aria-labelledby={`paper-${paper.key}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-4 px-5 pb-5 sm:px-6 sm:pb-6 md:grid-cols-[1fr_11rem] md:items-center md:gap-8">
                      <div className="min-w-0">
                        <p className="text-sm leading-relaxed text-muted">{paper.summary}</p>
                        {(paper.caseStudy || paper.demo || paper.certificate) && (
                          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                            {paper.caseStudy && (
                              <Link to={`/projects/${paper.caseStudy}`} className="-my-1.5 inline-flex items-center gap-1.5 py-1.5 text-primary hover:underline">
                                Case study <FiArrowRight size={14} />
                              </Link>
                            )}
                            {paper.demo && (
                              <a href={paper.demo} target="_blank" rel="noreferrer" className="-my-1.5 inline-flex items-center gap-1.5 py-1.5 text-muted hover:text-primary">
                                <FiExternalLink size={14} /> Demo
                              </a>
                            )}
                            {paper.certificate && (
                              <a href={paper.certificate} target="_blank" rel="noreferrer" className="-my-1.5 inline-flex items-center gap-1.5 py-1.5 text-muted hover:text-primary">
                                <FiAward size={14} /> Certificate
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                      {paper.metric && (
                        <p className="flex items-baseline gap-2 md:flex-col md:items-end md:gap-0 md:text-right">
                          <strong className="text-gradient text-2xl font-extrabold md:text-3xl">{paper.metric.value}</strong>
                          <span className="text-xs text-muted">{paper.metric.label}</span>
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </ul>

      <h3 className="mt-14 text-xl font-bold text-text">How I evaluate</h3>
      <ol className="mt-5 grid gap-4 sm:grid-cols-3">
        {PRACTICES.map((item, i) => (
          <li key={item.title} className="rounded-2xl border border-border bg-white/90 p-5">
            <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 font-mono text-sm font-bold text-blue-600">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h4 className="mt-3 text-sm font-bold text-text">{item.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </li>
        ))}
      </ol>

      <LeakageLab />

      <div className="mt-12 flex justify-center">
        <Link to="/research" className="inline-flex items-center gap-2.5 rounded-full bg-text px-6 py-3 text-sm font-semibold text-white shadow-sm">
          {research.length > HOME_COUNT ? `All ${research.length} papers, citations and details` : "Authors, citations and details"} <FiArrowRight size={15} />
        </Link>
      </div>
    </Section>
  );
}
