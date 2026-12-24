import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

function RevealTitle({ text }) {
  const words = String(text).split(" ");
  return (
    <motion.h2
      className="text-3xl font-bold tracking-tight text-text sm:text-4xl lg:text-5xl"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.07 }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0 } }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

// Left-aligned heading over a rule; on wide screens the subtitle sits opposite the title.
export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 flex flex-col gap-3 border-b border-border pb-6 text-left md:flex-row md:items-end md:justify-between md:gap-10">
      <div>
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-3 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary"
          >
            <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-gradient-to-r from-primary to-primary-2" />
            {eyebrow}
          </motion.p>
        )}
        <RevealTitle text={title} />
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="max-w-sm break-words leading-relaxed text-muted md:pb-1 md:text-right"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

export default function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`relative overflow-x-clip py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-6">{children}</div>
    </section>
  );
}
