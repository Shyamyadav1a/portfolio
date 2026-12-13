import { useEffect, useState } from "react";
import { useActiveSection } from "../hooks/motion";

const NAV = [
  { id: "ventures", label: "Ventures" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
];
const IDS = ["top", ...NAV.map((n) => n.id)];

export function LogoMark({ size = 30, inverted = false }) {
  const bg = inverted ? "#FFFFFF" : "#000000";
  const fg = inverted ? "#000000" : "#FFFFFF";
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      <rect width="30" height="30" rx="7" fill={bg} />
      <rect x="6" y="9" width="18" height="4" rx="2" fill="#808080" />
      <rect className="logo-bar" x="6" y="9" width="13" height="4" rx="2" fill={fg} />
      <rect x="6" y="17" width="18" height="4" rx="2" fill={fg} />
    </svg>
  );
}

export default function Navbar() {
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="Shyam Yadav, home">
          <LogoMark />
          <span>Shyam Yadav</span>
        </a>

        <nav className="nav-links" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`nav-link${active === n.id ? " is-active" : ""}`}
              aria-current={active === n.id ? "true" : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-primary nav-cta">
          Get in touch
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
          Menu
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary" onClick={() => setOpen(false)}>
            Get in touch
          </a>
        </nav>
      )}
    </header>
  );
}
