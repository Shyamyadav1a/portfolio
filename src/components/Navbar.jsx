import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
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
  const [active, setActive] = useState("");
  const [pill, setPill] = useState(null);
  const listRef = useRef(null);
  const barRef = useRef(null);

  // Shrink after the first scroll, and fill the progress line.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Highlight the section in the middle of the screen.
  useEffect(() => {
    const ids = [...NAV.map((n) => n.id), "contact"];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    const top = document.getElementById("top") || document.querySelector(".hero");
    const io2 = top
      ? new IntersectionObserver(([e]) => e.isIntersecting && setActive(""), { rootMargin: "-45% 0px -50% 0px" })
      : null;
    if (top) io2.observe(top);
    return () => {
      io.disconnect();
      io2?.disconnect();
    };
  }, []);

  // Slide the highlight under the active link.
  useEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelector(`a[data-id="${active}"]`);
      setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    const t = setTimeout(measure, 0);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [active, scrolled]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="nav-shell">
        <a href="#top" className="brand" aria-label="Shyam Yadav, back to top" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">SY</span>
          <span className="brand-text">
            <span>Shyam Yadav</span>
            <small>Founder and AI engineer</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main" ref={listRef}>
          {pill && <span className="nav-pill" style={{ "--x": `${pill.x}px`, "--w": `${pill.w}px` }} aria-hidden="true" />}
          {NAV.map((n) => (
            <a key={n.id} data-id={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-k"
            onClick={() => window.dispatchEvent(new Event("command-menu:open"))}
            aria-label="Open quick menu"
          >
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>
          <a className="nav-icon" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a className="nav-icon" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="#contact" className="nav-cta">
            <span className="nav-dot" aria-hidden="true" />
            Get in touch
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </div>
        <span className="nav-progress" ref={barRef} aria-hidden="true" />
      </div>

      <div id="nav-sheet" className="nav-sheet" hidden={!open}>
        <nav aria-label="Mobile">
          {[...NAV, { id: "contact", label: "Contact" }].map((n, i) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              style={{ "--i": i }}
              aria-current={active === n.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav-sheet-foot">
          <a href={links.resume} target="_blank" rel="noreferrer">Résumé</a>
          <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </header>
  );
}
