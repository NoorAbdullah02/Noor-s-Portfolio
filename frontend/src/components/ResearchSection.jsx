import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import Section, { SectionHeading } from "./Section";
import PaperVisual from "./PaperVisual";
import { research } from "../data/portfolioData";

export default function ResearchSection() {
  return (
    <Section id="research">
      <SectionHeading eyebrow="Publications" title="Research" subtitle={`${research.length} accepted papers on machine learning for medical data`} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {research.map((paper, i) => (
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
                {paper.cvVenue ? "ISRC 2026" : paper.venue} · {paper.cvType || paper.type}
              </p>
              <h3 className="mt-2 text-base font-bold leading-snug text-text">{paper.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{paper.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/60 pt-4 text-sm font-medium">
                {paper.metric && (
                  <span className="mr-auto">
                    <strong className="text-gradient text-lg font-extrabold">{paper.metric.value}</strong>{" "}
                    <span className="text-xs text-muted">{paper.metric.label}</span>
                  </span>
                )}
                {paper.caseStudy && (
                  <Link to={`/projects/${paper.caseStudy}`} className="inline-flex items-center gap-1.5 text-primary hover:underline">
                    Case study <FiArrowRight size={14} />
                  </Link>
                )}
                {paper.demo && (
                  <a href={paper.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-primary">
                    <FiExternalLink size={14} /> Demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link to="/research" className="inline-flex items-center gap-2.5 rounded-full bg-text px-6 py-3 text-sm font-semibold text-white shadow-sm">
          Authors, citations and details <FiArrowRight size={15} />
        </Link>
      </div>
    </Section>
  );
}
