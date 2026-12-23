import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { profile } from "../data/portfolioData";

// Shared frame for the standalone pages: title, scroll position and header.
export default function PageShell({ title, back = "/#projects", backLabel = "Back to portfolio", wide = false, children }) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} — ${profile.name}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, [title]);

  return (
    <div className="min-h-screen bg-bg bg-dots px-4 py-8 text-text sm:px-6 sm:py-12">
      <div className={`mx-auto ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link to={back} className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-primary">
            <FiArrowLeft size={15} /> {backLabel}
          </Link>
          <Link to="/" className="font-mono text-base font-bold">
            <span className="text-gradient">&lt;Noor</span>
            <span className="text-text">.dev/&gt;</span>
          </Link>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
