import { Link, Navigate, useParams } from "react-router-dom";
import { FiArrowRight, FiExternalLink, FiGithub } from "react-icons/fi";
import PageShell from "../components/PageShell";
import { featuredProjects } from "../data/portfolioData";
import { caseStudies } from "../data/caseStudies";

const card = "rounded-2xl border border-border bg-white/90";

function Heading({ children }) {
  return <h2 className="mb-4 mt-12 text-xl font-bold text-text">{children}</h2>;
}

export default function CaseStudy() {
  const { slug } = useParams();
  const study = caseStudies[slug];
  if (!study) return <Navigate to="/#projects" replace />;

  const project = featuredProjects.find((p) => p.title === study.project);
  const slugs = Object.keys(caseStudies);
  const next = slugs[(slugs.indexOf(slug) + 1) % slugs.length];

  return (
    <PageShell title={study.project}>
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">Case study</p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{study.project}</h1>
      <p className="mt-4 text-base leading-relaxed text-muted">{study.lead}</p>

      <div className="mt-6 flex flex-wrap gap-2.5">
        {project?.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-text px-5 py-2.5 text-sm font-semibold text-white">
            <FiExternalLink size={15} /> Live demo
          </a>
        )}
        {project?.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:border-text/30">
            <FiGithub size={15} /> Source code
          </a>
        )}
      </div>

      <dl className="mt-8 grid gap-3 sm:grid-cols-3">
        {study.facts.map((fact) => (
          <div key={fact.label} className={`${card} flex flex-col-reverse p-5`}>
            <dt className="mt-1 text-xs text-muted">{fact.label}</dt>
            <dd className="text-gradient text-2xl font-extrabold">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <Heading>The problem</Heading>
      <p className="leading-relaxed text-muted">{study.problem}</p>

      <Heading>How it works</Heading>
      <ol className="space-y-3">
        {study.pipeline.map((step, i) => (
          <li key={step.title} className={`${card} flex gap-4 p-4`}>
            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-2 font-mono text-sm font-bold text-white">
              {i + 1}
            </span>
            <div>
              <h3 className="text-sm font-bold">{step.title}</h3>
              <p className="mt-0.5 text-sm text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      {study.table && (
        <>
          <Heading>Results</Heading>
          <div className={`${card} overflow-x-auto`}>
            <table className="w-full min-w-[480px] text-left text-sm">
              <caption className="px-4 pt-3 text-left text-xs text-muted">{study.table.caption}</caption>
              <thead>
                <tr className="border-b border-border">
                  {study.table.head.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {study.table.rows.map(([name, ...cells]) => (
                  <tr key={name} className="border-b border-border/50 last:border-0">
                    <th scope="row" className="px-4 py-3 font-medium">{name}</th>
                    {cells.map((cell, i) => (
                      <td key={i} className="whitespace-nowrap px-4 py-3 text-muted">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {study.figures && (
        <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">
          {study.figures.map((figure) => (
            <figure key={figure.src} className={`${card} p-3`}>
              <a href={figure.src} target="_blank" rel="noreferrer">
                <img src={figure.src} alt={figure.caption} width={figure.width} height={figure.height} loading="lazy" className="h-auto w-full rounded-lg" />
              </a>
              <figcaption className="mt-2 text-center text-xs text-muted">{figure.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <Heading>{study.highlights.title}</Heading>
      <ul className={`${card} list-disc space-y-2 py-5 pl-9 pr-5 text-sm leading-relaxed text-muted`}>
        {study.highlights.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <nav className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-sm font-semibold">
        <Link to="/research" className="text-muted hover:text-primary">All research papers</Link>
        <Link to={`/projects/${next}`} className="inline-flex items-center gap-2 text-primary">
          Next: {caseStudies[next].project} <FiArrowRight size={15} />
        </Link>
      </nav>
    </PageShell>
  );
}
