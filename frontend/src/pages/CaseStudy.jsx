import { Link, Navigate, useParams } from "react-router-dom";
import { FiArrowRight, FiCheck, FiExternalLink, FiGithub } from "react-icons/fi";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import useScrollEffects from "../hooks/useScrollEffects";
import { featuredProjects } from "../data/portfolioData";
import { caseStudies } from "../data/caseStudies";

const card = "rounded-2xl border border-border bg-white/90";
const isWide = (figure) => figure.width / figure.height > 2;

function Heading({ id, children }) {
  return (
    <h2 id={id} className="mb-4 mt-12 flex scroll-mt-28 items-center gap-3 text-xl font-bold text-text">
      <span aria-hidden="true" className="h-6 w-1.5 rounded-full bg-gradient-to-b from-blue-500 to-sky-500" />
      {children}
    </h2>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const effects = useScrollEffects(slug);
  const study = caseStudies[slug];
  if (!study) return <Navigate to="/#projects" replace />;

  const project = featuredProjects.find((p) => p.title === study.project);
  const slugs = Object.keys(caseStudies);
  const next = slugs[(slugs.indexOf(slug) + 1) % slugs.length];
  const nextImage = featuredProjects.find((p) => p.title === caseStudies[next].project)?.image;
  const sections = [
    ["problem", "The problem"],
    ["method", "How it works"],
    study.table && ["results", "Results"],
    ["notes", study.highlights.title],
  ].filter(Boolean);
  // With an odd number of ordinary figures the last one would sit beside empty space.
  const narrow = (study.figures || []).filter((figure) => !isWide(figure));
  const lonely = narrow.length % 2 ? narrow[narrow.length - 1] : null;

  return (
    <PageShell title={study.project}>
      <PageHero eyebrow="Case study" title={study.project}>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">{study.lead}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          {project?.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-shadow hover:shadow-blue-600/45">
              <FiExternalLink size={15} /> Live demo
            </a>
          )}
          {project?.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50">
              <FiGithub size={15} /> Source code
            </a>
          )}
        </div>

        <dl className="mt-8 grid gap-3 sm:grid-cols-3">
          {study.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
              <dt className="mt-1 text-xs text-muted">{fact.label}</dt>
              <dd className="text-3xl font-extrabold text-text">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <nav aria-label="On this page" className="mt-6 flex flex-wrap justify-center gap-2">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-muted transition-colors hover:border-blue-300 hover:text-blue-700">
            {label}
          </a>
        ))}
      </nav>

      <Heading id="problem">The problem</Heading>
      <p className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 text-base leading-relaxed text-text/80 sm:p-6">{study.problem}</p>

      <Heading id="method">How it works</Heading>
      <div ref={effects} className="relative">
        <ol className="space-y-3">
        {study.pipeline.map((step, i) => (
          <li key={step.title} className={`${card} relative flex gap-4 p-4 transition-[border-color,box-shadow] hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/10`}>
            {/* One piece per gap, so the line ends at the last number however tall the cards are. */}
            {i < study.pipeline.length - 1 && <span data-draw aria-hidden="true" className="absolute left-[31px] top-8 z-10 h-[calc(100%+0.75rem)] w-0.5 origin-top bg-blue-500" />}
            <span data-light className="relative z-20 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-2 font-mono text-sm font-bold text-white transition-[filter,scale] duration-500 data-[lit=false]:scale-90 data-[lit=false]:brightness-150 data-[lit=false]:saturate-50">
              {i + 1}
            </span>
            <div>
              <h3 className="text-sm font-bold">{step.title}</h3>
              <p className="mt-0.5 text-sm text-muted">{step.text}</p>
            </div>
          </li>
        ))}
        </ol>
      </div>

      {study.table && (
        <>
          <Heading id="results">Results</Heading>
          <div className={`${card} overflow-hidden`}>
            {/* Outside the scroller, so it wraps instead of being cut off on phones. */}
            <p id="results-caption" className="px-4 py-3 text-xs text-muted">{study.table.caption}</p>
            <div className="overflow-x-auto">
            <table aria-labelledby="results-caption" className={`w-full text-left text-sm ${study.table.head.length > 2 ? "min-w-[480px]" : ""}`}>
              <thead>
                <tr className="border-b border-blue-100 bg-blue-50/70">
                  {study.table.head.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {study.table.rows.map(([name, ...cells]) => (
                  <tr key={name} className="border-b border-border/50 last:border-0 hover:bg-blue-50/40">
                    <th scope="row" className="px-4 py-3 font-medium">{name}</th>
                    {cells.map((cell, i) => (
                      <td key={i} className="whitespace-nowrap px-4 py-3 text-muted">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </>
      )}

      {study.figures && (
        <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">
          {study.figures.map((figure) => (
            // Wide diagrams take the whole row, otherwise their labels are too small to read.
            <figure key={figure.src} className={`${card} p-3 ${isWide(figure) || figure === lonely ? "sm:col-span-2" : ""}`}>
              <a href={figure.src} target="_blank" rel="noreferrer">
                <img src={figure.src} alt={figure.caption} width={figure.width} height={figure.height} loading="lazy" className="h-auto w-full rounded-lg" />
              </a>
              <figcaption className="mt-2 text-center text-xs text-muted">{figure.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <Heading id="notes">{study.highlights.title}</Heading>
      <ul className="grid gap-3 sm:grid-cols-2">
        {study.highlights.items.map((item) => (
          <li key={item} className={`${card} flex gap-3 p-4 text-sm leading-relaxed text-muted`}>
            <span aria-hidden="true" className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <FiCheck size={13} />
            </span>
            {item}
          </li>
        ))}
      </ul>

      <Link to={`/projects/${next}`} className={`${card} group mt-12 flex items-center gap-4 p-4 transition-[border-color,box-shadow] hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10`}>
        {nextImage && <img src={nextImage} alt="" loading="lazy" className="hidden h-20 w-32 flex-shrink-0 rounded-xl border border-border object-cover object-top sm:block" />}
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">Next case study</span>
          <span className="mt-1 block font-bold text-text">{caseStudies[next].project}</span>
        </span>
        <FiArrowRight size={18} className="flex-shrink-0 text-primary transition-transform group-hover:translate-x-1" />
      </Link>
      <p className="mt-4 text-center text-sm font-semibold">
        <Link to="/research" className="text-muted hover:text-primary">All research papers</Link>
      </p>
    </PageShell>
  );
}
