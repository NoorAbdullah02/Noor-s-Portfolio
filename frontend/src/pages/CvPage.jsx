import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCode, FiCpu, FiDownload, FiExternalLink, FiFileText, FiMessageCircle } from "react-icons/fi";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import { profile, cv } from "../data/portfolioData";
import { acceptedPapers } from "../data/research";

const PREVIEW_IMAGE = profile.resumeUrl.replace(/\.pdf$/i, ".png");

const HIGHLIGHTS = [
  { icon: FiFileText, title: `${acceptedPapers.length} accepted papers`, text: "Machine learning for medical data", to: "/research" },
  { icon: FiCode, title: "ICPC Dhaka Regional", text: "Competitive programming contestant", to: "/#qualification" },
  { icon: FiCpu, title: "RoboSpark Champion", text: "Robotics and embedded systems", to: "/#qualification" },
];

export default function CvPage() {
  const [loaded, setLoaded] = useState(false);

  return (
    <PageShell title="CV" back="/" wide>
        <PageHero eyebrow="Curriculum Vitae" title={profile.name}>
          <p className="mt-3 text-sm text-muted">{cv.role}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-shadow hover:shadow-blue-600/45"
            >
              <FiDownload size={15} /> Download PDF
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
            >
              <FiExternalLink size={15} /> Open PDF
            </a>
          </div>
        </PageHero>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_17rem]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-3xl border border-border bg-white/90 shadow-xl shadow-text/5"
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

          <aside className="space-y-3 lg:sticky lg:top-28">
            {HIGHLIGHTS.map(({ icon: Icon, title, text, to }) => (
              <Link key={title} to={to} className="group flex items-center gap-3 rounded-2xl border border-border bg-white/90 p-4 transition-colors hover:border-blue-300">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-text">{title}</span>
                  <span className="block text-xs text-muted">{text}</span>
                </span>
                <FiArrowRight size={14} className="flex-shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-white/90 p-5 text-center">
              <p className="text-sm text-muted">Want to talk?</p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 lg:w-full lg:flex-col lg:items-stretch lg:[&>a]:justify-center">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-shadow hover:shadow-lg hover:shadow-blue-600/30"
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
          </aside>
        </div>
    </PageShell>
  );
}
