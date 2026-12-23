import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { sendContactMessage } from "../lib/api";

const initialForm = { name: "", email: "", phone: "", message: "" };

const inputClass =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-base text-text outline-none transition-all placeholder:text-muted/50 focus:border-primary focus:ring-4 focus:ring-primary/10 sm:text-sm";
const labelClass = "text-[11px] font-semibold uppercase tracking-[0.12em] text-text/70";

export default function ContactForm({ className = "" }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await sendContactMessage(form);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setError(err?.response?.data?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`relative min-w-0 space-y-5 rounded-3xl border border-border bg-white/80 p-5 shadow-sm sm:p-8 ${className}`}
    >
      <div>
        <h3 className="text-xl font-semibold tracking-tight text-text">Send a message</h3>
        <p className="mt-1 text-left text-sm text-muted">It goes straight to my inbox — I usually reply within a day.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Name</span>
          <input name="name" value={form.name} onChange={onChange} required autoComplete="name" placeholder="Your full name" className={inputClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Email</span>
          <input type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" placeholder="you@example.com" className={inputClass} />
        </label>
      </div>
      <label className="block">
        <span className={labelClass}>Phone <span className="font-normal normal-case tracking-normal text-muted/70">(optional)</span></span>
        <input name="phone" value={form.phone} onChange={onChange} autoComplete="tel" placeholder="+880 …" className={inputClass} />
      </label>
      <label className="block">
        <span className={labelClass}>Message</span>
        <textarea
          name="message" value={form.message} onChange={onChange} required rows={5}
          placeholder="Tell me about your project, idea or question…"
          className={`${inputClass} resize-none`}
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-shine group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-text px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-text/15 transition-shadow hover:shadow-primary/30 disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <FiSend size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>

      {status === "success" && (
        <motion.p
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm font-medium text-green-600"
        >
          <FiCheckCircle /> Thanks for reaching out! I'll get back to you soon.
        </motion.p>
      )}
      {status === "error" && (
        <motion.p
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-red-500"
        >
          <FiAlertCircle /> {error}
        </motion.p>
      )}
    </motion.form>
  );
}
