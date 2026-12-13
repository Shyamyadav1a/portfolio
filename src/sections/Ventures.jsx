import { FaArrowRight } from "react-icons/fa";
import { ventures } from "../data/content";
import { prefersReducedMotion } from "../hooks/motion";
import SplitHeading from "../components/SplitHeading";
import VentureIcon from "../components/VentureIcon";

const MARQUEE = [
  "Import & Export",
  "Strategy Consulting",
  "EdTech",
  "Generative AI",
  "Forecasting",
  "Go-to-Market",
  "Data Science",
];

// Cursor glow and a gentle tilt that follows the pointer.
function onMove(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);
  if (prefersReducedMotion()) return;
  const rx = ((y / r.height) - 0.5) * -5;
  const ry = ((x / r.width) - 0.5) * 6;
  el.style.setProperty("--rx", `${rx}deg`);
  el.style.setProperty("--ry", `${ry}deg`);
}
function onLeave(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export default function Ventures() {
  return (
    <section id="ventures" className="band-dark">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>
              {m}
              <i className="marquee-sep" />
            </span>
          ))}
        </div>
      </div>

      <div className="container section-pad">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow" data-reveal>Ventures</p>
            <SplitHeading>Three companies. One playbook.</SplitHeading>
          </div>
          <p className="section-sub" data-reveal style={{ "--i": 2 }}>
            Trade, consulting and education look like three different worlds.
            The playbook is the same: find a real problem, set a sharp strategy,
            and build the product and the team around it.
          </p>
        </div>

        <ol className="venture-grid">
          {ventures.map((v, i) => (
            <li key={v.id} id={v.id} className="venture-slot" data-reveal style={{ "--i": i }}>
              <article className="venture-card" onPointerMove={onMove} onPointerLeave={onLeave}>
                <span className="venture-ghost" aria-hidden="true">0{i + 1}</span>
                <div className="venture-top">
                  <span className="venture-icon"><VentureIcon id={v.id} /></span>
                  <span className="tag tag-dark">{v.category}</span>
                </div>
                <h3>{v.name}</h3>
                <p className="venture-tagline">{v.tagline}</p>
                <p className="venture-role">
                  {v.role} <span aria-hidden="true">·</span> {v.since}
                </p>
                <p className="venture-summary">{v.summary}</p>
                <ul className="venture-drives" aria-label={`What I drive at ${v.name}`}>
                  {v.drives.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                {v.link && (
                  <a className="venture-link" href={v.link} target="_blank" rel="noreferrer">
                    Visit {v.name} <FaArrowRight aria-hidden="true" />
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
