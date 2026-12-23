import { motion } from "framer-motion";

// The soft gradient panel that opens the standalone pages.
export default function PageHero({ eyebrow, title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[2rem] border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 px-5 py-9 text-center shadow-xl shadow-indigo-950/10 sm:px-10 sm:py-12"
    >
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500" />
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_top_right,rgb(196_181_253/0.35),transparent_55%),radial-gradient(circle_at_bottom_left,rgb(103_232_249/0.25),transparent_55%)]" />
      <div className="relative">
        <p className="inline-flex rounded-full border border-indigo-200 bg-white px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 shadow-sm">
          {eyebrow}
        </p>
        <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-text sm:text-4xl">{title}</h1>
        {children}
      </div>
    </motion.div>
  );
}
