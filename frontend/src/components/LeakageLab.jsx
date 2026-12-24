import { useMemo, useState } from "react";
import { FiRefreshCw } from "react-icons/fi";

// A toy illustration of patient-level leakage; none of this is data from a study.
const PATIENTS = 12;
const IMAGES = 4;
const TEST_PATIENTS = 3;

// Small seeded generator, so a split only changes when the visitor asks for another.
const random = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

function pick(total, count, seed) {
  const next = random(seed * 7919 + 1);
  next();
  const items = Array.from({ length: total }, (_, i) => i);
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return new Set(items.slice(0, count));
}

const MODES = [
  { id: "image", label: "Split by image" },
  { id: "patient", label: "Split by patient" },
];

export default function LeakageLab() {
  const [mode, setMode] = useState("image");
  const [seed, setSeed] = useState(1);

  const patients = useMemo(() => {
    const test = mode === "image" ? pick(PATIENTS * IMAGES, TEST_PATIENTS * IMAGES, seed) : pick(PATIENTS, TEST_PATIENTS, seed);
    return Array.from({ length: PATIENTS }, (_, p) => {
      const images = Array.from({ length: IMAGES }, (_, i) => test.has(mode === "image" ? p * IMAGES + i : p));
      const inTest = images.filter(Boolean).length;
      return { images, inTest, leaked: inTest > 0 && inTest < IMAGES };
    });
  }, [mode, seed]);

  const leaked = patients.filter((p) => p.leaked);
  const contaminated = leaked.reduce((sum, p) => sum + p.inTest, 0);

  return (
    <div className="mt-6 rounded-2xl border border-border bg-white/90 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl">
          <h3 className="text-base font-bold text-text">Try it: how data leaks</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {PATIENTS} patients, {IMAGES} images each. Choose how to set aside test images and watch who ends up on both sides.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                mode === m.id ? "bg-blue-600 text-white" : "border border-border bg-white text-muted hover:text-text"
              }`}
            >
              {m.label}
            </button>
          ))}
          <button type="button" onClick={() => setSeed((s) => s + 1)} className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted hover:text-primary">
            <FiRefreshCw size={14} /> Shuffle
          </button>
        </div>
      </div>

      <ul className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {patients.map((patient, p) => (
          <li key={p} className={`rounded-xl border p-2 transition-colors ${patient.leaked ? "border-amber-400 bg-amber-50" : "border-border bg-white"}`}>
            <p className="flex justify-between text-[11px] font-semibold text-muted">
              <span>P{p + 1}</span>
              {patient.leaked && <span className="text-amber-800">both</span>}
            </p>
            <div className="mt-1.5 grid grid-cols-4 gap-1">
              {patient.images.map((isTest, i) => (
                <span
                  key={i}
                  title={`Patient ${p + 1}, image ${i + 1}: ${isTest ? "test" : "training"}`}
                  className={`aspect-square rounded transition-colors duration-500 ${isTest ? "bg-blue-600" : "bg-blue-100"}`}
                />
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-blue-100" /> Training</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-blue-600" /> Test</span>
        <span>Toy illustration, not data from my studies.</span>
      </div>

      <p aria-live="polite" className={`mt-4 rounded-xl px-4 py-3 text-sm leading-relaxed ${contaminated ? "bg-amber-50 text-amber-900" : "bg-emerald-50 text-emerald-900"}`}>
        <strong>
          {contaminated} of {TEST_PATIENTS * IMAGES} test images
        </strong>{" "}
        {contaminated
          ? "come from a patient the model also trained on, so the score can look better than it would on a new patient."
          : "share a patient with training. The test now measures how the model does on people it has not seen."}
      </p>
    </div>
  );
}
