import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiCheck, FiClock, FiCopy, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import ContactForm from "./ContactForm";
import { profile } from "../data/portfolioData";

const natoreTime = () =>
  new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit" });

const SOCIALS = [
  { label: "GitHub", href: profile.social.github, Icon: FiGithub },
  { label: "LinkedIn", href: profile.social.linkedin, Icon: FiLinkedin },
];

// Each opens a mail draft with the subject already filled in.
const TOPICS = ["A question about a paper", "Research collaboration", "Job or internship"];

function EmailCard() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState(natoreTime);

  useEffect(() => {
    const id = setInterval(() => setTime(natoreTime()), 20000);
    return () => clearInterval(id);
  }, []);

  // If the clipboard is unavailable the address stays visible to select by hand.
  const copy = () =>
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }, () => {});

  const [user, domain] = profile.email.split("@");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-cyan-800 to-indigo-800 p-6 text-white shadow-xl shadow-cyan-900/20 sm:p-8 md:col-span-2"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.1] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative flex items-center gap-4">
        <img src={profile.avatar} alt="" width="56" height="56" loading="lazy" className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-white/60" />
        <div>
          <p className="font-bold leading-tight">{profile.name}</p>
          <p className="mt-1 flex items-center gap-2 text-xs text-white/80">
            <span className="h-2 w-2 rounded-full bg-emerald-300" /> Open to collaboration
          </p>
        </div>
      </div>

      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Email me at</p>
        {/* Breaks only before the @, so the address never splits mid-word. */}
        <a href={`mailto:${profile.email}`} className="mt-2 block text-[0.95rem] font-bold leading-snug lg:text-lg [overflow-wrap:anywhere] hover:underline">
          {user}
          <wbr />@{domain}
        </a>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-teal-800 transition-transform hover:scale-[1.03]">
            <FiMail size={15} /> Write
          </a>
          <button type="button" onClick={copy} aria-live="polite" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
            {copied ? <FiCheck size={15} /> : <FiCopy size={15} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="relative">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Start with a subject</p>
        <ul className="mt-3 space-y-2">
          {TOPICS.map((topic) => (
            <li key={topic}>
              <a href={`mailto:${profile.email}?subject=${encodeURIComponent(topic)}`} className="group flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/20">
                {topic}
                <FiArrowUpRight size={16} className="flex-shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative space-y-4 border-t border-white/20 pt-5">
        <ul className="space-y-2.5 text-sm text-white/90">
          <li className="flex items-center gap-3"><FiMapPin size={15} /> {profile.location}</li>
          <li className="flex items-center gap-3"><FiClock size={15} /> <span className="tabular-nums">{time}</span> local time</li>
        </ul>
        <div className="flex gap-2">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold transition-colors hover:bg-white/20">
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
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Get in touch</p>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Questions or collaboration?</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Ask about a paper, suggest a study, or just say hello. Send a message here, or write by email.
        </p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-5">
        <EmailCard />
        <ContactForm className="md:col-span-3" />
      </div>
    </section>
  );
}
