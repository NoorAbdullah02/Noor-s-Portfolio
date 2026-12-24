import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import Section, { SectionHeading } from "./Section";
import PaperVisual from "./PaperVisual";
import { research, researchInterests, news, acceptedPapers, kindOf, isFirstAuthor, PRACTICES } from "../data/research";

// The home page shows the newest few; the research page lists them all.
const HOME_COUNT = 4;

export default function ResearchSection() {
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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {research.slice(0, HOME_COUNT).map((paper, i) => (
          <motion.article
            key={paper.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white/90 transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10"
          >
            <PaperVisual paper={paper} className="aspect-[2/1]" />
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                {kindOf(paper)} · {paper.series} · {paper.cvType || paper.type}
                {isFirstAuthor(paper) && <span className="ml-2 inline-block rounded-full bg-amber-50 px-2 py-0.5 normal-case tracking-normal text-amber-800">First author</span>}
              </p>
              <h3 className="mt-2 text-base font-bold leading-snug text-text">{paper.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{paper.summary}</p>
              {(paper.metric || paper.caseStudy || paper.demo) && (
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/60 pt-4 text-sm font-medium">
                  {paper.metric && (
                    <span className="mr-auto">
                      <strong className="text-gradient text-lg font-extrabold">{paper.metric.value}</strong>{" "}
                      <span className="text-xs text-muted">{paper.metric.label}</span>
                    </span>
                  )}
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
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <h3 className="mt-14 text-center text-xl font-bold text-text">How I evaluate</h3>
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

      <div className="mt-12 flex justify-center">
        <Link to="/research" className="inline-flex items-center gap-2.5 rounded-full bg-text px-6 py-3 text-sm font-semibold text-white shadow-sm">
          {research.length > HOME_COUNT ? `All ${research.length} papers, citations and details` : "Authors, citations and details"} <FiArrowRight size={15} />
        </Link>
      </div>
    </Section>
  );
}
