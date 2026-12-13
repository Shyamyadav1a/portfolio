import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import heroImage from "../assets/hero-workspace.jpg";
import { ventures, stats, links } from "../data/content";
import { prefersReducedMotion } from "../hooks/motion";
import CountUp from "../components/CountUp";

const TYPED = ["Yieldport", "VyuhanAI", "Pi Pursuit", "AI systems that ship"];

function useTyped(words) {
  const [text, setText] = useState(() => (prefersReducedMotion() ? words[0] : ""));
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let w = 0, c = 0, deleting = false, t;
    const step = () => {
      const word = words[w];
      if (!deleting && c < word.length) {
        c++; t = setTimeout(step, 75);
      } else if (!deleting) {
        deleting = true; t = setTimeout(step, 1600);
      } else if (c > 0) {
        c--; t = setTimeout(step, 40);
      } else {
        deleting = false; w = (w + 1) % words.length; t = setTimeout(step, 250);
      }
      setText(word.slice(0, c));
    };
    t = setTimeout(step, 900);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

export default function Hero() {
  const typed = useTyped(TYPED);
  const ref = useRef(null);

  // Spotlight that follows the pointer over the dot grid.
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section id="top" className="hero" ref={ref}>
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-in" style={{ "--d": "0ms" }}>
            Shyam Yadav · Founder · Strategist · AI Engineer
          </p>

          <h1 className="hero-title">
            <span className="line"><span style={{ "--d": "80ms" }}>I build companies</span></span>
            <span className="line"><span style={{ "--d": "180ms" }}>with strategy,</span></span>
            <span className="line"><span style={{ "--d": "280ms" }} className="muted">data and AI.</span></span>
          </h1>

          <p className="hero-lede hero-in" style={{ "--d": "420ms" }}>
            Founder of Yieldport and VyuhanAI, and co-founder and Chief Strategist
            at Pi Pursuit. I work where trade, consulting and education meet
            machine learning, and I turn that into products people use.
          </p>

          <ul className="venture-chips hero-in" style={{ "--d": "520ms" }} aria-label="Ventures">
            {ventures.map((v) => (
              <li key={v.id}>
                <a href={`#${v.id}`}>
                  <span className="chip-dot" aria-hidden="true" />
                  {v.name}
                  <span className="chip-cat">{v.category}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="hero-actions hero-in" style={{ "--d": "620ms" }}>
            <a className="btn btn-primary" href="#ventures">
              See my ventures <FaArrowRight aria-hidden="true" className="btn-arrow" />
            </a>
            <a className="btn btn-outline" href={links.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
            <a className="icon-btn" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a className="icon-btn" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div className="hero-visual hero-in" style={{ "--d": "300ms" }}>
          <div className="hero-photo">
            <img src={heroImage} alt="" width="1400" height="933" />
          </div>
          <div className="hero-terminal" aria-live="off">
            <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="term-line">
              <span className="term-comment">// currently building</span>
              <br />
              <span className="term-prompt">&gt;</span> <span className="term-typed">{typed}</span>
              <span className="term-cursor" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="stats" data-reveal>
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd>
                {s.prefix}
                <CountUp to={s.value} />
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
