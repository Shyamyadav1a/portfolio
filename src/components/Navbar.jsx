import { useEffect, useState } from "react";
import { useActiveSection } from "../hooks/motion";
import { links } from "../data/content";

const NAV = [
  { id: "ventures", label: "Ventures" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
];
const IDS = ["top", ...NAV.map((n) => n.id), "contact"];

export function Monogram({ className = "" }) {
  return (
    <span className={`monogram ${className}`} aria-hidden="true">
      S<span className="monogram-dot" />Y
    </span>
  );
}

export default function Navbar() {
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="brand" aria-label="Shyam Yadav, back to top">
          <Monogram />
          <span className="brand-name">Shyam Yadav</span>
        </a>

        <nav id="site-nav" className="nav-links" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className={`nav-link${active === n.id ? " is-active" : ""}`}
              aria-current={active === n.id ? "true" : undefined}
            >
              {n.label}
            </a>
          ))}
          <a className="nav-link nav-link-mobile" href={links.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="btn btn-ink btn-sm">Get in touch</a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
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
