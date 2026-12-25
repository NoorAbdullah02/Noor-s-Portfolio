import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiDownload, FiFileText, FiHome, FiUser, FiLayers, FiBookOpen, FiFolder, FiGithub, FiAward, FiMail } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import { openCvPreview } from "../lib/cvPreview";
import useScrollSpy from "../hooks/useScrollSpy";
import { scrollToSection } from "../lib/scrollToSection";
import { openCommandMenu } from "../lib/commandMenu";

const links = [
  { id: "home", label: "Home", Icon: FiHome },
  { id: "about", label: "About", Icon: FiUser },
  { id: "skills", label: "Skills", Icon: FiLayers },
  { id: "research", label: "Research", Icon: FiBookOpen },
  { id: "projects", label: "Projects", Icon: FiFolder },
  { id: "github", label: "GitHub", Icon: FiGithub },
  { id: "certificates", label: "Certificates", Icon: FiAward, path: "/certificates" },
  { id: "contact", label: "Contact", Icon: FiMail },
];
// Only the links that are sections of the home page take part in scroll-spy.
const ids = links.filter((l) => !l.path).map((l) => l.id);

// Which link to highlight on the standalone pages.
const pageSection = (path) => {
  if (path.startsWith("/research")) return "research";
  if (path.startsWith("/certificates")) return "certificates";
  if (path.startsWith("/projects/")) return "projects";
  if (path.startsWith("/cv")) return "";
  return null;
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const spiedId = useScrollSpy(ids);
  const page = pageSection(pathname);
  const activeId = page ?? spiedId;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Honour links such as /#contact: the target section may still be loading.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!ids.includes(id)) return;
    let tries = 0;
    const timer = setInterval(() => {
      if (scrollToSection(id) || ++tries > 40) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // Close the mobile menu with Escape or a tap outside the header.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onPointer = (e) => !e.target.closest("header") && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const handleClick = (id) => {
    setOpen(false);
    const link = links.find((l) => l.id === id);
    // A link with a path is a page of its own.
    if (link?.path) {
      if (pathname === link.path) window.scrollTo({ top: 0, behavior: "smooth" });
      else navigate(link.path);
      return;
    }
    // The research page is its own destination; other links lead back to the home page.
    if (page === "research" && id === "research") window.scrollTo({ top: 0, behavior: "smooth" });
    else if (!scrollToSection(id)) navigate(`/#${id}`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 print:hidden">
      <div className="mx-auto mt-4 max-w-6xl px-6">
        <motion.nav
          className="flex items-center justify-between rounded-2xl px-5 py-3 transition-[background-color,box-shadow] duration-200"
          style={{
            background: scrolled ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.65)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.7)",
            boxShadow: scrolled
              ? "0 4px 24px -8px rgba(37,99,235,0.15), 0 1px 0 rgba(255,255,255,0.9) inset"
              : "0 1px 0 rgba(255,255,255,0.9) inset",
          }}
        >
          <button
            onClick={() => handleClick("home")}
            className="font-mono text-lg font-bold tracking-tight"
          >
            <span className="text-gradient">&lt;Noor</span>
            <span className="text-text">.dev/&gt;</span>
          </button>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleClick(link.id)}
                  className={`relative rounded-full px-3 py-2 text-sm xl:px-4 font-medium transition-colors ${
                    activeId === link.id ? "text-on-accent" : "text-muted hover:text-text"
                  }`}
                >
                  {activeId === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-text"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.3 }}
                    />
                  )}
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={openCommandMenu}
              className="hidden whitespace-nowrap rounded-lg border border-border px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:border-primary hover:text-primary xl:block"
              title="Command menu (Ctrl+K)"
              aria-label="Open command menu"
            >
              Ctrl K
            </button>
            <button
              type="button"
              onClick={openCvPreview}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted transition-all hover:border-primary hover:text-primary hover:bg-primary/5"
              title="Preview CV"
            >
              <FiFileText size={14} /> CV
            </button>
            <button
              onClick={() => handleClick("contact")}
              className="btn-shine whitespace-nowrap rounded-full bg-text px-5 py-2 text-sm font-semibold text-white shadow-md shadow-text/15 transition-shadow hover:shadow-primary/30"
            >
              Hire Me
            </button>
          </div>

          <button
            className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-white/70 text-text transition-colors hover:bg-surface lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {open ? <FiX size={22} /> : <FiMenu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </motion.nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-3xl border border-white/80 bg-white/95 p-3 shadow-2xl shadow-blue-950/15 backdrop-blur-xl lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-2">
                {links.map((link, i) => {
                  const active = activeId === link.id;
                  return (
                    <motion.li key={link.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.03 * i, ease: [0.22, 1, 0.36, 1] }}>
                      <button
                        onClick={() => handleClick(link.id)}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-14 w-full items-center gap-2.5 rounded-2xl px-2.5 py-2.5 text-left text-[13px] font-semibold transition-colors min-[400px]:text-sm ${
                          active ? "bg-text text-white shadow-md shadow-text/20" : "bg-surface/70 text-text hover:bg-surface"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-xl ${active ? "bg-white/15 text-white" : "bg-white text-primary shadow-sm"}`}
                        >
                          <link.Icon size={15} />
                        </span>
                        <span className="min-w-0 flex-1 break-words leading-tight">{link.label}</span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
              <button
                onClick={() => handleClick("contact")}
                className="btn-shine mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
              >
                <FiMail size={15} /> Hire Me
              </button>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => { setOpen(false); openCvPreview(); }}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
                >
                  <FiFileText size={14} /> View CV
                </button>
                <a
                  href={profile.resumeUrl}
                  download
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
                >
                  <FiDownload size={14} /> Download
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
