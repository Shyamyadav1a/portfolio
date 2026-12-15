import { useEffect, useState } from "react";
import { links } from "../data/content";

const NAV = [
  { id: "ventures", label: "Ventures" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : " on-dark"}${open ? " is-open" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="brand" aria-label="Shyam Yadav, back to top">
          <span className="monogram" aria-hidden="true">SY</span>
          <span>Shyam Yadav</span>
        </a>
        <nav id="nav-links" className="nav-links" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <a className="nav-only-mobile" href={links.resume} target="_blank" rel="noreferrer">Résumé</a>
        </nav>
        <div className="nav-actions">
          <a href="#contact" className="btn btn-ink btn-sm">Get in touch</a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
