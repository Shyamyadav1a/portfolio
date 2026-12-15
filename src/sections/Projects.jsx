import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { projects, projectFilters } from "../data/content";
import { TechIcon } from "../components/TechIcon";
import SplitHeading from "../components/SplitHeading";

const CAT_TONE = { Forecasting: "turmeric", GenAI: "red", Analytics: "cumin", "Deep Learning": "wheat" };

// A small drawing for each kind of project. It animates when the card is hovered.
function Visual({ category }) {
  if (category === "Forecasting") {
    return (
      <svg viewBox="0 0 320 140" className="pv" aria-hidden="true">
        <path className="pv-grid" d="M0 35H320M0 70H320M0 105H320" />
        <path className="pv-line" pathLength="1" d="M10 110 L50 92 L80 100 L120 70 L150 80 L190 52" />
        <path className="pv-fore" pathLength="1" d="M190 52 L230 40 L270 46 L310 24" />
        <circle className="pv-dot" cx="190" cy="52" r="5" />
      </svg>
    );
  }
  if (category === "GenAI") {
    return (
      <svg viewBox="0 0 320 140" className="pv" aria-hidden="true">
        <rect className="pv-bub" x="20" y="22" width="170" height="34" rx="17" />
        <rect className="pv-bub alt" x="110" y="68" width="190" height="34" rx="17" />
        <rect className="pv-bub" x="20" y="112" width="90" height="20" rx="10" />
        <circle className="pv-dot pulse-1" cx="38" cy="122" r="4" />
        <circle className="pv-dot pulse-2" cx="54" cy="122" r="4" />
        <circle className="pv-dot pulse-3" cx="70" cy="122" r="4" />
      </svg>
    );
  }
  if (category === "Analytics") {
    const bars = [70, 45, 95, 60, 110, 82, 40];
    return (
      <svg viewBox="0 0 320 140" className="pv" aria-hidden="true">
        <path className="pv-grid" d="M0 130H320" />
        {bars.map((h, i) => (
          <rect key={i} className="pv-bar" x={20 + i * 42} y={130 - h} width="26" height={h} rx="4" style={{ "--i": i }} />
        ))}
      </svg>
    );
  }
  const nodes = [[40, [30, 70, 110]], [160, [20, 55, 90, 125]], [280, [50, 90]]];
  return (
    <svg viewBox="0 0 320 140" className="pv" aria-hidden="true">
      {nodes[0][1].flatMap((a) => nodes[1][1].map((b) => <path key={`a${a}${b}`} className="pv-edge" d={`M40 ${a} L160 ${b}`} />))}
      {nodes[1][1].flatMap((a) => nodes[2][1].map((b) => <path key={`b${a}${b}`} className="pv-edge" d={`M160 ${a} L280 ${b}`} />))}
      {nodes.flatMap(([x, ys]) => ys.map((y) => <circle key={`${x}${y}`} className="pv-node" cx={x} cy={y} r="8" />))}
    </svg>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="section work">
      <div className="wrap">
        <div className="work-head">
          <SplitHeading className="h-section" text="Things I've built." />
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

        <ul className="cards" key={filter}>
          {shown.map((p, i) => (
            <li key={p.title} className={`card card-${CAT_TONE[p.category]}`} style={{ "--i": i }}>
              <div className="card-visual">
                <Visual category={p.category} />
                <span className="card-cat">{p.category}</span>
              </div>
              <div className="card-body">
                <h3 className="card-title">{p.title}</h3>
                <p className="card-desc">{p.desc}</p>
                <p className="card-impact"><strong>Why it matters.</strong> {p.impact}</p>
                <ul className="tags">
                  {p.tech.map((t) => <li key={t}><TechIcon name={t} />{t}</li>)}
                </ul>
                <a className="card-link" href={p.link} target="_blank" rel="noreferrer">
                  <FaGithub aria-hidden="true" /> View the code
                  <span className="sr-only"> for {p.title} on GitHub</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
