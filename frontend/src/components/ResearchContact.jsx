import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiBriefcase, FiCheck, FiClock, FiCopy, FiFileText, FiGithub, FiLinkedin, FiMail, FiMapPin, FiUsers } from "react-icons/fi";
import ContactForm from "./ContactForm";
import { profile } from "../data/portfolioData";

const natoreTime = () =>
  new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit" });

const SOCIALS = [
  { label: "GitHub", href: profile.social.github, Icon: FiGithub },
  { label: "LinkedIn", href: profile.social.linkedin, Icon: FiLinkedin },
];

// Each opens a mail draft with the subject already filled in.
const TOPICS = [
  { label: "A question about a paper", Icon: FiFileText, tone: "bg-sky-100 text-sky-700" },
  { label: "Research collaboration", Icon: FiUsers, tone: "bg-violet-100 text-violet-700" },
  { label: "Job or internship", Icon: FiBriefcase, tone: "bg-amber-100 text-amber-700" },
];

function EmailCard() {
  const [copied, setCopied] = useState(null);
  const [time, setTime] = useState(natoreTime);

  useEffect(() => {
    const id = setInterval(() => setTime(natoreTime()), 20000);
    return () => clearInterval(id);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    setTimeout(() => setCopied(null), 2000);
  };

  const [user, domain] = profile.email.split("@");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6 text-text shadow-xl shadow-indigo-950/10 sm:p-8 lg:col-span-2"
    >
      <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_top_right,rgb(165_180_252/0.35),transparent_55%),radial-gradient(circle_at_bottom_left,rgb(196_181_253/0.3),transparent_55%)]" />

      <div className="relative flex items-center gap-4">
        <img src={profile.avatar} alt="" width="56" height="56" loading="lazy" className="h-14 w-14 flex-shrink-0 rounded-full object-cover object-top ring-2 ring-indigo-300" />
        <div>
          <p className="font-bold leading-tight">{profile.name}</p>
          <p className="mt-1 flex items-center gap-2 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Open to collaboration
          </p>
        </div>
      </div>

      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">Email me at</p>
        {/* Breaks only before the @, so the address never splits mid-word. */}
        <a href={`mailto:${profile.email}`} className="mt-2 block text-[0.95rem] font-bold leading-snug lg:text-lg [overflow-wrap:anywhere] hover:underline">
          {user}
          <wbr />@{domain}
        </a>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition-transform hover:scale-[1.03]">
            <FiMail size={15} /> Write
          </a>
          <button type="button" onClick={copy} aria-live="polite" className="inline-flex items-center justify-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-3 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50">
            {copied ? <FiCheck size={15} /> : <FiCopy size={15} />}
            {copied === null ? "Copy" : copied ? "Copied" : "Copy failed"}
          </button>
        </div>
      </div>

      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">Start with a subject</p>
        <ul className="mt-3 space-y-2">
          {TOPICS.map(({ label, Icon, tone }) => (
            <li key={label}>
              <a href={`mailto:${profile.email}?subject=${encodeURIComponent(label)}`} className="group flex items-center gap-3 rounded-2xl border border-border bg-white px-3 py-2.5 text-sm font-semibold transition-[border-color,box-shadow] hover:border-indigo-300 hover:shadow-md hover:shadow-indigo-500/10">
                <span className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-xl ${tone}`}>
                  <Icon size={15} />
                </span>
                <span className="flex-1">{label}</span>
                <FiArrowUpRight size={16} className="flex-shrink-0 text-muted/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-600" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative space-y-4 border-t border-indigo-100 pt-5">
        <ul className="space-y-2.5 text-sm text-muted">
          <li className="flex items-center gap-3"><FiMapPin size={15} className="text-indigo-600" /> {profile.location}</li>
          <li className="flex items-center gap-3"><FiClock size={15} className="text-indigo-600" /> <span><span className="tabular-nums">{time}</span> local time</span></li>
        </ul>
        <div className="flex gap-2">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold transition-colors hover:border-indigo-300 hover:text-indigo-700">
              <Icon size={14} /> {label}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ResearchContact() {
  return (
    <section id="research-contact" className="mt-16">
      <div className="text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Get in touch</p>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Questions or collaboration?</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Ask about a paper, suggest a study, or just say hello. Send a message here, or write by email.
        </p>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-5">
        <EmailCard />
        <ContactForm accent className="lg:col-span-3" />
      </div>
    </section>
  );
}
