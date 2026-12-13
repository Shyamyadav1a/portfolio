import { FaArrowRight } from "react-icons/fa";
import { ventures } from "../data/content";

const MARQUEE = [
  "Import & Export",
  "Strategy Consulting",
  "EdTech",
  "Generative AI",
  "Forecasting",
  "Go-to-Market",
  "Data Science",
];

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
        <div className="section-head" data-reveal>
          <p className="eyebrow">Ventures</p>
          <h2>Three companies, one way of working.</h2>
          <p className="section-sub">
            I start with the problem, set the strategy, and build the product
            and the team around it. These are the companies I'm building now.
          </p>
        </div>

        <ol className="venture-grid">
          {ventures.map((v, i) => (
            <li
              key={v.id}
              id={v.id}
              className="venture-card"
              data-reveal
              style={{ "--i": i }}
            >
              <div className="venture-top">
                <span className="venture-index">0{i + 1}</span>
                <span className="tag tag-dark">{v.category}</span>
              </div>
              <h3>{v.name}</h3>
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
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
