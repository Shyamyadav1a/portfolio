import { useEffect } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Adds "is-visible" to every [data-reveal] and [data-split] element as it
// scrolls into view. Siblings that reveal together get a small stagger.
export function useRevealOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal], [data-split]");
    els.forEach((el) => {
      if (!el.hasAttribute("data-reveal") || el.style.getPropertyValue("--stagger")) return;
      const group = [...(el.parentElement?.children || [])].filter((c) => c.hasAttribute("data-reveal"));
      const i = group.indexOf(el);
      if (i > 0) el.style.setProperty("--stagger", `${Math.min(i, 6) * 90}ms`);
    });
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Cursor spotlight on cards and a gentle magnetic pull on primary buttons.
// One delegated listener for the whole page; skipped for touch and reduced motion.
const SPOT = ".card, .skill, .principle, .tab, .creds li, .contact-board, .vp-sheet, .now-card";
const MAGNET = ".btn-glow, .nav-cta, .ask-fab, .btn-ink";

export function usePointerEffects() {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let magnet = null;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const spot = e.target.closest?.(SPOT);
        if (spot) {
          const r = spot.getBoundingClientRect();
          spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
          spot.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
        const m = e.target.closest?.(MAGNET);
        if (magnet && magnet !== m) magnet.style.transform = "";
        magnet = m;
        if (m) {
          const r = m.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          m.style.transform = `translate(${dx * 8}px, ${dy * 6}px)`;
        }
      });
    };
    const onLeave = () => {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);
}
