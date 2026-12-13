import SplitHeading from "../components/SplitHeading";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal>Projects</p>
          <SplitHeading>Things I've built.</SplitHeading>
          <p className="section-sub" data-reveal style={{ "--i": 2 }}>
            Forecasting engines, analytics and AI systems, built to solve real
            problems.
          </p>
        </div>

        <ul className="project-grid">
          {projects.map((p, i) => (
            <li key={p.title} data-reveal style={{ "--i": i % 3 }}>
              <a className="project-card" href={p.link} target="_blank" rel="noreferrer">
                <div className="project-top">
                  <span className="venture-index">{String(i + 1).padStart(2, "0")}</span>
                  <FaGithub aria-hidden="true" className="project-gh" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <ul className="tag-row" aria-label="Tech">
                  {p.tech.map((t) => (
                    <li key={t} className="tag">{t}</li>
                  ))}
                </ul>
                <span className="project-more">
                  View on GitHub <FaArrowRight aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
