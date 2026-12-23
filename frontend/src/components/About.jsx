import { useState } from "react";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiMapPin, FiBookOpen, FiArrowUpRight, FiCode, FiCpu, FiActivity, FiTool } from "react-icons/fi";
import Section, { SectionHeading } from "./Section";
import { profile, stats, education } from "../data/portfolioData";
import useCountUp from "../hooks/useCountUp";
import { trackSpotlight } from "../lib/spotlight";

const EASE = [0.22, 1, 0.36, 1];

// Same order as profile.focus.
const FOCUS_STYLES = [
  { Icon: FiCode, tone: "bg-indigo-100 text-indigo-700" },
  { Icon: FiActivity, tone: "bg-violet-100 text-violet-700" },
  { Icon: FiCpu, tone: "bg-sky-100 text-sky-700" },
  { Icon: FiTool, tone: "bg-amber-100 text-amber-700" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7, delay, ease: EASE },
});

function Lead() {
  const [before, after] = profile.aboutLead.split(profile.aboutHighlight);
  return (
    <motion.p
      {...fadeUp(0)}
      className="border-l-4 border-indigo-500 pl-5 text-left text-2xl font-semibold leading-snug tracking-tight text-text sm:text-[1.9rem]"
    >
      {before}
      <span className="text-gradient">{profile.aboutHighlight}</span>
      {after}
    </motion.p>
  );
}

function Stat({ value, label, index }) {
  const [inView, setInView] = useState(false);
  const count = useCountUp(value, 1400, inView);
  return (
    <motion.div
      onViewportEnter={() => setInView(true)}
      viewport={{ once: true }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
      className="bg-bg px-5 py-7 sm:px-7"
    >
      <div className="text-4xl font-bold tracking-tight text-text tabular-nums sm:text-5xl">
        {count}
        <span className="text-gradient">+</span>
      </div>
      <div className="mt-2 text-xs font-medium leading-snug text-muted sm:text-sm">{label}</div>
    </motion.div>
  );
}

export default function About() {
  const infoRows = [
    { icon: FiUser, label: "Name", value: profile.name },
    { icon: FiBookOpen, label: "Currently studying", value: `B.Sc. in ICE · BAUET (${education[0].time})` },
    { icon: FiMapPin, label: "Location", value: profile.location },
    { icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  ];

  return (
    <Section id="about">
      <SectionHeading eyebrow="About Me" title="Who I Am" subtitle="A quick look at my background" />

      {/* No photo here: the one at the top of the page is enough. */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <div className="min-w-0">
          <Lead />

          <motion.div {...fadeUp(0.1)} className="mt-6 space-y-4">
            {profile.about.map((p, i) => (
              <p key={i} className="!text-left leading-loose text-muted">{p}</p>
            ))}
          </motion.div>

          <motion.ul {...fadeUp(0.18)} className="mt-7 flex flex-wrap gap-2">
            {profile.focus.map((f, i) => {
              const { Icon, tone } = FOCUS_STYLES[i % FOCUS_STYLES.length];
              return (
                <li key={f} className="inline-flex items-center gap-2.5 rounded-2xl border border-indigo-100 bg-white py-2 pl-2 pr-4 text-sm font-medium text-text shadow-sm">
                  <span aria-hidden="true" className={`grid h-8 w-8 place-items-center rounded-xl ${tone}`}>
                    <Icon size={15} />
                  </span>
                  {f}
                </li>
              );
            })}
          </motion.ul>
        </div>

        <motion.div
          {...fadeUp(0.26)}
          className="min-w-0 overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 shadow-xl shadow-indigo-950/10"
        >
          <div className="h-1.5 bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500" />
          <ul className="grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-1">
            {infoRows.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span aria-hidden="true" className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-indigo-100 text-indigo-700">
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">{label}</span>
                    <span className={`mt-0.5 block font-semibold text-text [overflow-wrap:anywhere] ${value.length > 24 ? "text-[13px]" : "text-sm"}`}>{value.split("@").flatMap((part, i) => (i ? [<wbr key={i} />, `@${part}`] : [part]))}</span>
                  </span>
                </>
              );
              const box = "flex h-full items-center gap-3 rounded-2xl border border-indigo-100 bg-white p-3.5";
              return (
                <li key={label} className="min-w-0">
                  {href ? (
                    <a href={href} title={value} className={`${box} group transition-[border-color,box-shadow] hover:border-indigo-300 hover:shadow-md`}>
                      {content}
                      <FiArrowUpRight size={15} className="ml-auto flex-shrink-0 text-muted transition-colors group-hover:text-indigo-600" />
                    </a>
                  ) : (
                    <div className={box}>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>

      <motion.div
        {...fadeUp(0)}
        onPointerMove={trackSpotlight}
        className="spotlight mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-sm sm:grid-cols-4"
      >
        {stats.map((s, i) => (
          <Stat key={s.label} value={s.value} label={s.label} index={i} />
        ))}
      </motion.div>
    </Section>
  );
}
