import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiDownload, FiExternalLink, FiMessageCircle } from "react-icons/fi";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import { profile, cv } from "../data/portfolioData";

const PREVIEW_IMAGE = profile.resumeUrl.replace(/\.pdf$/i, ".png");

export default function CvPage() {
  const [loaded, setLoaded] = useState(false);

  return (
    <PageShell title="CV" back="/">
        <PageHero eyebrow="Curriculum Vitae" title={profile.name}>
          <p className="mt-3 text-sm text-muted">{cv.role}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-shadow hover:shadow-indigo-600/45"
            >
              <FiDownload size={15} /> Download PDF
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
            >
              <FiExternalLink size={15} /> Open PDF
            </a>
          </div>
        </PageHero>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 overflow-hidden rounded-3xl border border-border bg-white/90 shadow-xl shadow-text/5"
        >
          <div className="relative bg-[#f3f3f8] p-3 sm:p-6">
            {!loaded && <div className="mx-auto aspect-[210/297] w-full max-w-[640px] animate-pulse rounded-lg bg-white shadow-sm" />}
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="block">
            <img
              src={PREVIEW_IMAGE}
              alt="CV preview, opens the PDF"
              onLoad={() => setLoaded(true)}
              className={`mx-auto w-full max-w-[640px] rounded-lg bg-white shadow-xl shadow-text/10 ring-1 ring-black/5 transition-opacity duration-300 ${
                loaded ? "opacity-100" : "absolute inset-x-0 opacity-0"
              }`}
            />
            </a>
            <p className="mt-3 text-center text-xs text-muted sm:hidden">Tap the page to open the full PDF</p>
          </div>
        </motion.div>

        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted">Want to talk? Email me or use the contact form.</p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-shadow hover:shadow-lg hover:shadow-indigo-600/30"
            >
              Email {profile.name.split(" ")[0]}
            </a>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-text/30"
            >
              <FiMessageCircle size={15} /> Contact form
            </Link>
          </div>
        </div>
    </PageShell>
  );
}
