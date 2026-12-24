// Screenshot of the paper's companion site, or a typeset cover when it has none.
export default function PaperVisual({ paper, className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-blue-700 to-sky-600 ${className}`}>
      {paper.image ? (
        <img src={paper.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-white">
          <span className="rounded-full border border-white/40 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">{paper.series}</span>
          <span className="max-w-xs text-xl font-bold leading-snug">{(paper.shortTitle || paper.title).replace(/ paper$/i, "")}</span>
        </div>
      )}
    </div>
  );
}
