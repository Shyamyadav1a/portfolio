import { useState } from "react";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import { projects, projectFilters } from "../data/content";
import SplitHeading from "../components/SplitHeading";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="section-pad">
      <div className="container">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow" data-reveal>Projects</p>
            <SplitHeading>Proof of work.</SplitHeading>
          </div>
          <p className="section-sub" data-reveal style={{ "--i": 2 }}>
            Forecasting, GenAI, analytics and deep learning, each built around
            a real-world problem. These are the same skills I bring to my
            ventures.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects" data-reveal>
          {projectFilters.map((f) => {
            const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                type="button"
                className={`filter${filter === f ? " is-active" : ""}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-wrap" data-reveal>
        <ul className="project-grid" key={filter} aria-live="polite">
          {shown.map((p, i) => (
            <li key={p.title} className="project-item" style={{ "--i": i }}>
              <a className="project-card" href={p.link} target="_blank" rel="noreferrer">
                <div className="project-top">
                  <span className="tag">{p.category}</span>
                  <FaGithub aria-hidden="true" className="project-gh" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <p className="project-impact">
                  <span>Why it matters</span>
                  {p.impact}
                </p>
                <ul className="tag-row tag-row-quiet" aria-label="Tech">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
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
      </div>
    </section>
  );
}
