// Long smooth scrolls feel slow, so jump most of the way and glide only the last part.
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return false;

  const distance = el.getBoundingClientRect().top;
  const glide = window.innerHeight * 0.6;
  if (Math.abs(distance) > window.innerHeight * 1.5) {
    window.scrollBy({ top: distance - Math.sign(distance) * glide, behavior: "instant" });
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  return true;
}
