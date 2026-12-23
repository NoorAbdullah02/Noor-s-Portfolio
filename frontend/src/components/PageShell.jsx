import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import SiteNav from "./SiteNav";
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
    <div className="min-h-screen bg-bg bg-dots px-4 pb-8 pt-28 text-text sm:px-6 sm:pb-12 print:pt-8">
      <SiteNav />
      <div className={`mx-auto ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        <div className="mb-6">
          <Link to={back} className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-primary">
            <FiArrowLeft size={15} /> {backLabel}
          </Link>
        </div>
        <main>{children}</main>
      </div>
    </div>
  );
}
