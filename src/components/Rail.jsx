import { useEffect, useState } from "react";
import { links } from "../data/content";

const NAV = [
  { id: "top", label: "Intro" },
  { id: "ventures", label: "Ventures" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const FALLBACK = { tone: "red", label: "Hello", note: "", nav: "top" };

// Watches every [data-tone] block and reports the one crossing the middle
// of the viewport, so the rail can take on its colour and title.
function useCurrentBlock() {
  const [current, setCurrent] = useState(FALLBACK);
  useEffect(() => {
    const blocks = [...document.querySelectorAll("[data-tone]")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const d = e.target.dataset;
          setCurrent({ tone: d.tone, label: d.label, note: d.note ?? "", nav: d.nav ?? e.target.id });
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  return current;
}

export default function Rail() {
  const current = useCurrentBlock();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`rail tone-${current.tone}${open ? " is-open" : ""}`}>
      <div className="rail-top">
        <a href="#top" className="brand" aria-label="Shyam Yadav, back to top">
          <span className="monogram" aria-hidden="true">SY</span>
          <span className="brand-name">Shyam Yadav</span>
        </a>
        <button
          type="button"
          className="rail-toggle"
          aria-expanded={open}
          aria-controls="rail-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>

      <div className="rail-now" aria-hidden="true">
        <p key={current.label} className="rail-label">{current.label}</p>
        <p key={`${current.label}-note`} className="rail-note">{current.note}</p>
      </div>

      <div className="rail-bottom">
        <nav id="rail-nav" className="rail-nav" aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={current.nav === n.id ? "true" : undefined}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="rail-links">
          <li><a href={`mailto:${links.email}`}>Email</a></li>
          <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={links.resume} target="_blank" rel="noreferrer">Résumé</a></li>
        </ul>
      </div>
    </header>
  );
}
