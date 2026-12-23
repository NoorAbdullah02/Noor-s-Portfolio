import { useEffect, useRef } from "react";

let loading;
// GSAP is only fetched once a page actually uses it.
function loadGsap() {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    // Lazy sections and images change the page height, which moves every trigger point.
    let timer;
    new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(true), 200);
    }).observe(document.body);
    return gsap;
  }).catch(() => {
    // These are decorations: carry on without them and try again next time.
    loading = undefined;
    return null;
  });
  return loading;
}

// Scroll-linked effects for everything inside the returned ref:
//   data-draw        a line that grows downwards as you scroll past it
//   data-light       gets data-lit="true" once it reaches the reading position
//   data-drift="40"  moves up by that many pixels while crossing the screen
//   data-pan         slowly scrolls a screenshot inside its frame
// `key` re-runs the effects when the content changes. Skipped for reduced motion.
export default function useScrollEffects(key) {
  const ref = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let media;
    // Don't even download GSAP for visitors who asked for less motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    loadGsap().then((gsap) => {
      const root = ref.current;
      if (cancelled || !root || !gsap) return;
      media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        root.querySelectorAll("[data-draw]").forEach((line) => {
          gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: line.parentElement, start: "top 72%", end: "bottom 72%", scrub: 0.4 } });
        });
        root.querySelectorAll("[data-light]").forEach((el) => {
          gsap.timeline({
            scrollTrigger: { trigger: el, start: "top 72%", onEnter: () => (el.dataset.lit = "true"), onLeaveBack: () => (el.dataset.lit = "false") },
          });
          el.dataset.lit = String(el.getBoundingClientRect().top < window.innerHeight * 0.72);
        });
        root.querySelectorAll("[data-drift]").forEach((el) => {
          const distance = Number(el.dataset.drift);
          gsap.fromTo(el, { y: distance / 2 }, { y: -distance / 2, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
        root.querySelectorAll("img[data-pan], [data-pan] img").forEach((img) => {
          gsap.fromTo(img, { objectPosition: "50% 0%" }, { objectPosition: "50% 100%", ease: "none", scrollTrigger: { trigger: img, start: "top 65%", end: "bottom 15%", scrub: 0.8 } });
        });
        // Without the animation everything should look finished, so undo the unlit state.
        return () => root.querySelectorAll("[data-light]").forEach((el) => delete el.dataset.lit);
      });
    });
    return () => {
      cancelled = true;
      media?.revert();
    };
  }, [key]);

  return ref;
}
