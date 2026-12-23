import { FiFileText } from "react-icons/fi";

// Screenshot of the paper's companion site, or a plain gradient cover when it has none.
export default function PaperVisual({ paper, className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-primary/15 to-primary-2/25 ${className}`}>
      {paper.image ? (
        <img src={paper.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-dots">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-2 text-white shadow-lg shadow-primary/30">
            <FiFileText size={26} />
          </span>
        </div>
      )}
    </div>
  );
}
