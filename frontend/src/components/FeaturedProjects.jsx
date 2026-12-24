import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiGithub, FiExternalLink, FiArrowUpRight, FiActivity, FiBarChart2, FiShield, FiCloud, FiLayers, FiBookOpen } from "react-icons/fi";
import Section, { SectionHeading } from "./Section";
import { featuredProjects, profile } from "../data/portfolioData";
import { trackSpotlight } from "../lib/spotlight";
import { caseStudySlug } from "../data/caseStudies";

const PROJECT_ICONS = { activity: FiActivity, chart: FiBarChart2, shield: FiShield, cloud: FiCloud, layers: FiLayers };

function ProjectCover({ project }) {
  if (project.image) {
    return (
      <>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary-2/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </>
    );
  }
  // No screenshot: a typeset cover in the project's colours, darkened so white text stays readable.
  const Icon = PROJECT_ICONS[project.icon] || FiActivity;
  const [c1, c2] = project.color || ["#2563eb", "#0284c7"];
  const dark = (color) => `color-mix(in srgb, ${color} 68%, #0b0b1a)`;
  return (
    <div aria-hidden="true" className="relative flex h-full w-full flex-col justify-end overflow-hidden p-5 text-white" style={{ background: `linear-gradient(135deg, ${dark(c1)}, ${dark(c2)})` }}>
      <Icon size={150} className="absolute -right-6 -top-5 opacity-[0.14] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
      <span className="relative mb-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-white/30 bg-white/15">
        <Icon size={20} />
      </span>
      {/* "Name — what it is" and "Name (what it is)" both shorten to the name. */}
      <span className="relative line-clamp-2 text-xl font-bold leading-snug">{project.title.split(/ — | \(/)[0]}</span>
      <span className="relative mt-1.5 truncate font-mono text-[11px] text-white/85">{project.tags.slice(0, 3).join(" · ")}</span>
    </div>
  );
}

const FILTERS = [
  { id: "all", label: "All" },
  { id: "research", label: "ML Research" },
  { id: "software", label: "Software" },
  { id: "hardware", label: "Hardware" },
];
const PREVIEW_COUNT = 6;

const inFilter = (id) => (project) => id === "all" || project.category === id;

export default function FeaturedProjects() {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const matching = featuredProjects.filter(inFilter(filter));
  const visible = expanded ? matching : matching.slice(0, PREVIEW_COUNT);

  const selectFilter = (id) => {
    setFilter(id);
    setExpanded(false);
  };

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Portfolio"
        title="Featured Projects"
        subtitle="A few things I've built and shipped"
      />

      <div className="-mt-6 mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => selectFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              filter === f.id ? "bg-text text-white" : "border border-border bg-white text-muted hover:text-text"
            }`}
          >
            {f.label} <span className="opacity-60">{featuredProjects.filter(inFilter(f.id)).length}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            onPointerMove={trackSpotlight}
            className="spotlight group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-bg transition-[box-shadow,transform,border-color] duration-300 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1"
          >
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-primary to-primary-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="absolute top-3 right-4 font-mono text-7xl font-black select-none leading-none text-text/[0.04] group-hover:text-text/[0.07] transition-all duration-300 pointer-events-none">
              {String(i + 1).padStart(2, "0")}
            </div>

            <div className="relative h-48 overflow-hidden">
              <ProjectCover project={project} />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-bold text-text text-base group-hover:text-primary transition-colors duration-200">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-muted leading-relaxed">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-surface/60 px-3 py-0.5 font-mono text-[10px] font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-border/50">
                {caseStudySlug(project.title) && (
                  <Link
                    to={`/projects/${caseStudySlug(project.title)}`}
                    className="-my-1.5 inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <FiBookOpen size={15} /> Case study
                  </Link>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="-my-1.5 inline-flex items-center gap-1.5 py-1.5 text-sm font-medium text-muted hover:text-primary transition-colors"
                  >
                    <FiGithub size={15} /> Code
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="-my-1.5 inline-flex items-center gap-1.5 py-1.5 text-sm font-medium text-muted hover:text-primary transition-colors"
                  >
                    <FiExternalLink size={15} /> Live Demo
                  </a>
                )}
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <FiArrowUpRight size={18} className="text-primary" />
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {matching.length > PREVIEW_COUNT && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="rounded-full border border-primary/40 bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            {expanded ? "Show fewer projects" : `Show all ${matching.length} projects`}
          </button>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 flex flex-wrap justify-center gap-3"
      >
        <Link
          to="/research"
          className="inline-flex items-center gap-2.5 rounded-full bg-text px-6 py-3 text-sm font-semibold text-white shadow-sm"
        >
          <FiBookOpen size={16} />
          Read about my research
        </Link>
        <a
          href={profile.social.github}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-white/80 px-6 py-3 text-sm font-semibold text-text shadow-sm transition-colors hover:border-text/30"
        >
          <FiGithub size={16} />
          Explore all projects on GitHub
          <FiArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </motion.div>
    </Section>
  );
}
