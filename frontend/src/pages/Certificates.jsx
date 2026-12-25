import { motion } from "framer-motion";
import { FiAward, FiCalendar, FiFlag } from "react-icons/fi";
import PageShell from "../components/PageShell";
import CertificateGallery from "../components/CertificateGallery";
import { certificates } from "../data/certificates";

const years = certificates.map((c) => Number(c.sort.slice(0, 4)));

const STATS = [
  { value: certificates.length, label: "certificates", Icon: FiAward, tone: "bg-blue-100 text-blue-700" },
  { value: certificates.filter((c) => c.kind === "Competition").length, label: "competitions", Icon: FiFlag, tone: "bg-sky-100 text-sky-700" },
  { value: Math.max(...years) - Math.min(...years) + 1, label: `years, ${Math.min(...years)}–${Math.max(...years)}`, Icon: FiCalendar, tone: "bg-amber-100 text-amber-700" },
];

export default function Certificates() {
  return (
    <PageShell title="Certificates" back="/" wide>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 px-5 py-10 text-center shadow-xl shadow-blue-950/10 sm:px-10 sm:py-14"
      >
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-sky-500" />
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-10 h-72 w-72 rounded-full bg-cyan-300/25 blur-3xl" />
        <div className="relative">
          <p className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 shadow-sm">
            Recognition
          </p>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-text sm:text-6xl">Certificates</h1>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
            Programming contests, robotics, conferences and workshops. Tap any certificate to <strong className="font-semibold text-blue-700">view it full size</strong>.
          </p>
          <dl className="mx-auto mt-9 grid max-w-2xl grid-cols-3 gap-3 sm:gap-4">
            {STATS.map(({ value, label, Icon, tone }) => (
              <div key={label} className="flex flex-col items-center rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
                <span aria-hidden="true" className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
                  <Icon size={18} />
                </span>
                <dt className="order-last mt-1 text-xs font-medium text-muted">{label}</dt>
                <dd className="mt-3 text-2xl font-extrabold leading-none text-text sm:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>

      <div className="mt-10">
        <CertificateGallery />
      </div>
    </PageShell>
  );
}
