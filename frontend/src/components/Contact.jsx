import { lazy, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiMapPin, FiClock } from "react-icons/fi";
import Section, { SectionHeading } from "./Section";
import Safe3D from "./three/Safe3D";
import { profile } from "../data/portfolioData";
import ContactForm from "./ContactForm";

const ContactGlobe = lazy(() => import("./three/ContactGlobe"));

const natoreTime = () =>
  new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit" });

function LocalClock() {
  const [time, setTime] = useState(natoreTime);
  useEffect(() => {
    const id = setInterval(() => setTime(natoreTime()), 20000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time}</span>;
}

function StaticGlobe() {
  return (
    <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-[55%] sm:h-64 sm:w-64">
      <div className="absolute -inset-6 rounded-full bg-primary-2/20 blur-2xl" />
      <div className="relative h-full w-full overflow-hidden rounded-full border border-white/70 shadow-[inset_-20px_-30px_60px_rgba(37,99,235,0.25)]"
        style={{ background: "radial-gradient(circle at 35% 30%, #ffffff, #e0e7ff 45%, #bae6fd 100%)" }}>
        <div className="absolute inset-0 animate-[marquee_40s_linear_infinite] opacity-70"
          style={{ backgroundImage: "radial-gradient(circle, #3b82f6 1.2px, transparent 1.4px)", backgroundSize: "10px 10px", width: "200%" }} />
      </div>
    </div>
  );
}

function GlobeCard() {
  const ref = useRef(null);
  const nearView = useInView(ref, { once: true, margin: "300px" });
  const inView = useInView(ref, { margin: "100px" });
  return (
    <div ref={ref} className="relative mb-2 h-80 overflow-hidden rounded-3xl border border-border bg-[radial-gradient(ellipse_at_center,_#eef0ff_0%,_#fafafa_70%)]">
      <div className="absolute inset-0 bg-dots opacity-50" />
      {nearView && (
        <Safe3D fallback={<StaticGlobe />}>
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 -top-4">
            <ContactGlobe active={inView} />
          </motion.div>
        </Safe3D>
      )}
      {!nearView && <StaticGlobe />}

      <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-[11px] font-semibold text-text shadow-sm">
        <FiClock size={11} className="text-primary" /> <LocalClock /> in Natore
      </div>
      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/85 px-4 py-2.5 shadow-sm">
        <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-text">
          <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <span className="truncate"><span className="hidden sm:inline">Based in </span>{profile.location}</span>
        </div>
        <span className="flex-shrink-0 rounded-full bg-gradient-to-r from-primary to-primary-2 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">Remote · Worldwide</span>
      </div>
    </div>
  );
}

export default function Contact() {
  const infoItems = [
    { icon: <FiMail size={17} />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <FiMapPin size={17} />, label: "Location", value: profile.location },
  ];

  return (
    <Section id="contact">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <SectionHeading
        eyebrow="Contact"
        title="Let's Build Something Together"
        subtitle="Have a project, an idea, or just want to say hi? My inbox is open."
      />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 space-y-4 md:col-span-2"
        >
          <GlobeCard />
          <p className="mb-2 text-sm leading-relaxed text-muted">
            Whether you have a question, a project idea, or want to collaborate — don't hesitate to reach out. I reply within 24 hours.
          </p>

          <ul className="overflow-hidden rounded-3xl border border-border bg-white/80 shadow-sm">
            {infoItems.map((item) => (
              <li key={item.label} className="border-b border-border/70 last:border-0">
                {(() => {
                  const inner = (
                    <>
                      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-surface text-text/70 transition-colors group-hover:bg-text group-hover:text-white">
                        {item.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">{item.label}</span>
                        <span className="block font-medium text-text [overflow-wrap:anywhere]">{item.value}</span>
                      </span>
                    </>
                  );
                  return item.href ? (
                    <a href={item.href} className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-primary/[0.03]">{inner}</a>
                  ) : (
                    <div className="group flex items-center gap-4 px-5 py-4">{inner}</div>
                  );
                })()}
              </li>
            ))}
          </ul>
        </motion.div>

        <ContactForm className="md:col-span-3 md:self-start" />
      </div>
    </Section>
  );
}
