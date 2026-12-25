import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiMaximize2, FiX } from "react-icons/fi";
import { certificates, certificateKinds } from "../data/certificates";

const EASE = [0.22, 1, 0.36, 1];
// Once there are more certificates than this, the list breaks into pages.
const PAGE_SIZE = 12;

const KIND_TONE = {
  Award: "bg-amber-50 text-amber-800",
  Competition: "bg-blue-50 text-blue-700",
  Volunteer: "bg-emerald-50 text-emerald-700",
  Workshop: "bg-sky-50 text-sky-700",
  Conference: "bg-sky-50 text-sky-700",
};

const navButton =
  "grid h-11 w-11 flex-shrink-0 place-items-center rounded-full border border-border bg-white text-text shadow-md transition-colors hover:text-primary focus-visible:outline-2";

function Lightbox({ list, index, onClose, onMove }) {
  const cert = list[index];
  const dialog = useRef(null);
  const closeButton = useRef(null);

  // Focus the close button once when it opens.
  useEffect(() => {
    closeButton.current?.focus();
  }, []);

  // Keyboard: Esc closes, arrows move, Tab stays inside the dialog.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onMove(-1);
      else if (e.key === "ArrowRight") onMove(1);
      else if (e.key === "Tab" && dialog.current) {
        const focusable = dialog.current.querySelectorAll("button, a[href]");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, onMove]);

  // The page behind does not scroll while the dialog is open.
  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, []);

  return (
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate: ${cert.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[120] flex flex-col bg-slate-100/95 backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-4 px-4 pt-4 sm:px-8 sm:pt-6" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            {cert.kind} · {cert.date}
          </p>
          <h3 className="mt-1 text-base font-bold leading-snug text-text sm:text-xl">{cert.title}</h3>
          <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
        </div>
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close certificate"
          className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-full border border-border bg-white text-text shadow-md transition-colors hover:text-primary"
        >
          <FiX size={20} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-20">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onMove(-1);
          }}
          aria-label="Previous certificate"
          className={`${navButton} absolute left-2 top-1/2 z-10 -translate-y-1/2 sm:left-6`}
        >
          <FiChevronLeft size={20} />
        </button>
        <motion.img
          key={cert.slug}
          src={cert.image}
          alt={`${cert.title}, ${cert.issuer}, ${cert.date}`}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full rounded-lg bg-white object-contain shadow-2xl shadow-slate-900/20 ring-1 ring-black/5"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onMove(1);
          }}
          aria-label="Next certificate"
          className={`${navButton} absolute right-2 top-1/2 z-10 -translate-y-1/2 sm:right-6`}
        >
          <FiChevronRight size={20} />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 px-4 pb-4 text-sm text-muted sm:px-8 sm:pb-6" onClick={(e) => e.stopPropagation()}>
        <span aria-live="polite">
          {index + 1} of {list.length}
        </span>
        <a href={cert.image} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
          <FiExternalLink size={14} /> Open full size
        </a>
      </div>
    </motion.div>
  );
}

export default function CertificateGallery() {
  const [kind, setKind] = useState("All");
  const [page, setPage] = useState(1);
  const listTop = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  // The card that opened the dialog gets focus back when it closes.
  const opener = useRef(null);

  const filtered = kind === "All" ? certificates : certificates.filter((c) => c.kind === kind);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const close = useCallback(() => {
    setOpenIndex(null);
    opener.current?.focus();
  }, []);
  const total = filtered.length;
  const move = useCallback((step) => setOpenIndex((i) => (i === null ? i : (i + step + total) % total)), [total]);

  const changeKind = (next) => {
    setKind(next);
    setPage(1);
  };
  const goTo = (p) => {
    setPage(p);
    listTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="certificates">
      <div ref={listTop} className="mb-6 flex scroll-mt-24 flex-wrap gap-2" role="group" aria-label="Filter certificates">
        {["All", ...certificateKinds].map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => changeKind(k)}
            aria-pressed={kind === k}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              kind === k ? "bg-blue-600 text-white shadow-md shadow-blue-600/25" : "border border-border bg-white text-muted hover:text-text"
            }`}
          >
            {k} <span className="opacity-60">{k === "All" ? certificates.length : certificates.filter((c) => c.kind === k).length}</span>
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((cert, i) => (
            <motion.li
              key={cert.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(i, 5) * 0.04, ease: EASE }}
            >
              <button
                type="button"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setOpenIndex(filtered.indexOf(cert));
                }}
                aria-label={`View certificate: ${cert.title}, ${cert.date}`}
                className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border bg-white/90 text-left shadow-sm transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
              >
                <span className="relative flex aspect-[3/2] items-center justify-center overflow-hidden bg-surface p-2">
                  <img
                    src={cert.thumb}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`max-h-full max-w-full rounded-md bg-white object-contain shadow-sm ring-1 ring-black/5 transition-transform duration-500 group-hover:scale-[1.03] ${cert.portrait ? "" : "h-full w-full"}`}
                  />
                  <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-text opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <FiMaximize2 size={14} />
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className={`rounded-full px-2.5 py-1 ${KIND_TONE[cert.kind] || "bg-blue-50 text-blue-700"}`}>{cert.kind}</span>
                    <span className="font-mono text-muted">{cert.date}</span>
                  </span>
                  <span className="mt-3 block font-semibold leading-snug text-text">{cert.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{cert.issuer}</span>
                </span>
              </button>
            </motion.li>
          ))}
      </ul>

      {pageCount > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Certificate pages">
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 1}
            aria-label="Previous page"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-muted transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronLeft size={18} />
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => goTo(n)}
              aria-current={n === current ? "page" : undefined}
              className={`h-10 min-w-10 rounded-full px-3 text-sm font-semibold transition-colors ${
                n === current ? "bg-blue-600 text-white shadow-md shadow-blue-600/25" : "border border-border bg-white text-muted hover:text-text"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === pageCount}
            aria-label="Next page"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-muted transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiChevronRight size={18} />
          </button>
        </nav>
      )}

      <AnimatePresence>{openIndex !== null && filtered[openIndex] && <Lightbox list={filtered} index={openIndex} onClose={close} onMove={move} />}</AnimatePresence>
    </div>
  );
}
