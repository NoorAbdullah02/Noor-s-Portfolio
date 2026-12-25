import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiArrowRight, FiFileText, FiDownload, FiMessageCircle, FiMail, FiGithub, FiLinkedin, FiCode, FiAward } from "react-icons/fi";
import { profile, featuredProjects } from "../data/portfolioData";
import { scrollToSection } from "../lib/scrollToSection";
import { openCvPreview } from "../lib/cvPreview";
import { openChat } from "../lib/chatOpen";
import { onCommandMenuOpen } from "../lib/commandMenu";
import { caseStudies } from "../data/caseStudies";

const newTab = (url) => window.open(url, "_blank", "noopener,noreferrer");

const commands = [
  ...["home", "about", "skills", "research", "projects", "github", "contact"].map((id) => ({
    label: `Go to ${id === "github" ? "GitHub" : id[0].toUpperCase() + id.slice(1)}`,
    Icon: FiArrowRight,
    section: id,
  })),
  { label: "All research papers", Icon: FiCode, path: "/research" },
  { label: "Certificates", Icon: FiAward, path: "/certificates" },
  ...Object.entries(caseStudies).map(([slug, study]) => ({
    label: `Case study: ${study.project}`,
    Icon: FiCode,
    path: `/projects/${slug}`,
  })),
  { label: "View CV", Icon: FiFileText, run: openCvPreview },
  {
    label: "Download CV",
    Icon: FiDownload,
    run: () => Object.assign(document.createElement("a"), { href: profile.resumeUrl, download: "" }).click(),
  },
  { label: "Ask the AI assistant", Icon: FiMessageCircle, run: openChat },
  { label: "Email Noor", Icon: FiMail, run: () => window.location.assign(`mailto:${profile.email}`) },
  { label: "Open GitHub profile", Icon: FiGithub, run: () => newTab(profile.social.github) },
  { label: "Open LinkedIn", Icon: FiLinkedin, run: () => newTab(profile.social.linkedin) },
  ...featuredProjects.filter((p) => p.demo || p.github).map((p) => ({
    label: `Project: ${p.title}`,
    Icon: FiCode,
    run: () => newTab(p.demo || p.github),
  })),
];

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return commands.filter((c) => words.every((w) => c.label.toLowerCase().includes(w)));
  }, [query]);

  useEffect(() => {
    const show = () => { setQuery(""); setIndex(0); setOpen(true); };
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    const off = onCommandMenuOpen(show);
    return () => { window.removeEventListener("keydown", onKey); off(); };
  }, []);

  useEffect(() => {
    listRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
  }, [index]);

  if (!open) return null;

  const run = (command) => {
    if (!command) return;
    setOpen(false);
    if (command.path) navigate(command.path);
    else if (command.section) {
      // Off the home page the section isn't there, so go to it.
      if (!scrollToSection(command.section)) navigate(`/#${command.section}`);
    } else command.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "Enter") { e.preventDefault(); run(results[index]); }
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      if (results.length) setIndex((i) => (i + step + results.length) % results.length);
    } else if (e.key === "Tab") e.preventDefault();
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-text/40 px-4 pt-[12vh] backdrop-blur-sm"
      onPointerDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div role="dialog" aria-modal="true" aria-label="Command menu" className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <FiSearch className="text-muted" size={16} />
          <input
            autoFocus
            value={query}
            onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search…"
            aria-label="Search commands"
            className="min-w-0 flex-1 bg-transparent py-3.5 text-base outline-none sm:text-sm"
          />
          <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted">Esc</kbd>
        </div>
        <ul ref={listRef} className="max-h-[50vh] overflow-y-auto p-2">
          {results.map((c, i) => (
            <li key={c.label}>
              <button type="button" onClick={() => run(c)} onPointerMove={() => setIndex(i)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${i === index ? "bg-text text-white" : "text-text"}`}>
                <c.Icon size={15} className="flex-shrink-0" />
                <span className="truncate">{c.label}</span>
              </button>
            </li>
          ))}
          {!results.length && <li className="px-3 py-6 text-center text-sm text-muted">No matching command</li>}
        </ul>
      </div>
    </div>
  );
}
