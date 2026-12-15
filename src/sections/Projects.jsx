import { useState } from "react";
import { projects, projectFilters } from "../data/content";

const CAT_TONE = { Forecasting: "turmeric", GenAI: "red", Analytics: "cumin", "Deep Learning": "wheat" };

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState(projects[0].title);
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="section work">
      <div className="wrap">
        <div className="work-head">
          <h2 className="h-section" data-reveal>Things I've built.</h2>
          <p className="intro-text" data-reveal>
            Forecasting, GenAI, analytics and deep learning. Each one taught me
            something I now use in my ventures.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              className="chip"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className="chip-count">{f === "All" ? projects.length : projects.filter((p) => p.category === f).length}</span>
            </button>
          ))}
        </div>

        <ul className="work-list">
          {shown.map((p) => {
            const open = openId === p.title;
            const id = p.title.replace(/\W+/g, "-").toLowerCase();
            return (
              <li key={p.title} className={`work-row${open ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    className="work-toggle"
                    aria-expanded={open}
                    aria-controls={`${id}-panel`}
                    onClick={() => setOpenId(open ? null : p.title)}
                  >
                    <span className="work-title">{p.title}</span>
                    <span className="work-cat"><i className={`dot dot-${CAT_TONE[p.category]}`} aria-hidden="true" />{p.category}</span>
                    <span className="work-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${id}-panel`} className="work-panel" role="region" aria-label={p.title} hidden={!open}>
                  <div className="work-panel-inner">
                    <p className="work-desc">{p.desc}</p>
                    <p className="work-impact"><strong>Why it matters.</strong> {p.impact}</p>
                    <ul className="tags">
                      {p.tech.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    <a className="text-link" href={p.link} target="_blank" rel="noreferrer">
                      View the code on GitHub
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
