import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import Section, { SectionHeading } from "./Section";
import PaperVisual from "./PaperVisual";
import { research } from "../data/portfolioData";

// Only demos anyone can use without signing in.
const demos = research.filter((paper) => paper.demo && paper.demoTitle);

export default function LiveDemos() {
  return (
    <Section id="demos" className="!pb-8 sm:!pb-12">
      <SectionHeading eyebrow="Live demos" title="Try My Work" subtitle="Research models you can run yourself, right in the browser" />
      {/* Centred, so a last row with one or two demos still looks deliberate. */}
      <div className="flex flex-wrap justify-center gap-6">
        {demos.map((paper, i) => (
          <motion.article
            key={paper.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group flex w-full flex-col overflow-hidden md:w-[calc((100%-3rem)/3)] rounded-2xl border border-indigo-100 bg-white shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/15"
          >
            <a href={paper.demo} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="relative block bg-gradient-to-br from-indigo-50 to-violet-50 px-4 pt-4">
              <div className="overflow-hidden rounded-t-xl border border-b-0 border-indigo-100 bg-white shadow-lg shadow-indigo-950/10 transition-transform duration-500 group-hover:-translate-y-1">
                {/* A small browser bar, showing where the demo really runs. */}
                <div className="flex items-center gap-1.5 border-b border-indigo-50 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-rose-300" />
                  <span className="h-2 w-2 rounded-full bg-amber-300" />
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />
                  <span className="ml-2 truncate font-mono text-[10px] text-muted">{new URL(paper.demo).host}</span>
                </div>
                <PaperVisual paper={paper} className="aspect-[5/3]" />
              </div>
              <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse" /> Live
              </span>
            </a>
            <div className="flex flex-1 flex-col border-t border-indigo-100 p-5 sm:p-6">
              {paper.metric && (
                <p className="mb-3 inline-flex self-start rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-700">
                  <strong className="mr-1.5">{paper.metric.value}</strong> {paper.metric.label}
                </p>
              )}
              <h3 className="text-lg font-bold leading-snug text-text">{paper.demoTitle}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{paper.demoText}</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <a href={paper.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-shadow hover:shadow-indigo-600/45">
                  Open demo <FiArrowUpRight size={15} />
                </a>
                <Link to={`/projects/${paper.caseStudy}`} className="rounded-full px-3 py-2 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50">
                  How it works
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-muted">Research demonstrations only, not for medical diagnosis.</p>
    </Section>
  );
}
