import { useEffect, useRef, useState } from "react";
import { manifesto } from "../data/content";
import { prefersReducedMotion } from "../hooks/motion";

const WORDS = manifesto.split(" ");

// Words light up one by one as the section scrolls through the viewport.
export default function Manifesto() {
  const ref = useRef(null);
  const [lit, setLit] = useState(() => (prefersReducedMotion() ? WORDS.length : 0));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf;
    const update = () => {
      raf = null;
      const r = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.2);
      setLit(Math.round(Math.max(0, Math.min(1, p)) * WORDS.length));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="manifesto" className="manifesto section-pad" aria-label="What I believe">
      <div className="container">
        <p className="eyebrow">What I believe</p>
        <p className="manifesto-text" ref={ref}>
          <span className="sr-only">{manifesto}</span>
          <span aria-hidden="true">
            {WORDS.map((w, i) => (
              <span key={i} className={i < lit ? "mw is-lit" : "mw"}>
                {w}{" "}
              </span>
            ))}
          </span>
        </p>
      </div>
    </section>
  );
}
