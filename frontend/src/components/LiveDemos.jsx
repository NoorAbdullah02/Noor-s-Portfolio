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
            className="group flex w-full flex-col overflow-hidden md:w-[calc((100%-3rem)/3)] rounded-2xl border border-border bg-white shadow-sm transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/15"
          >
            <a href={paper.demo} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="block border-b border-border">
              <PaperVisual paper={paper} className="aspect-[5/3]" />
            </a>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-bold text-text">{paper.demoTitle}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{paper.demoText}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <a href={paper.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-text px-4 py-2 text-sm font-semibold text-white">
                  Open demo <FiArrowUpRight size={15} />
                </a>
                <Link to={`/projects/${paper.caseStudy}`} className="text-sm font-semibold text-primary hover:underline">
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
