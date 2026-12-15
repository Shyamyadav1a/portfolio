import { useEffect, useRef, useState } from "react";
import { ventures } from "../data/content";
import VentureMotif from "../components/VentureMotif";
import SplitHeading from "../components/SplitHeading";

export default function Ventures() {
  const [index, setIndex] = useState(0);
  const tabs = useRef([]);
  const v = ventures[index];

  // Links like #venture-pipursuit (from the hero board) open that tab.
  useEffect(() => {
    const pick = () => {
      const i = ventures.findIndex((x) => `#venture-${x.id}` === window.location.hash);
      if (i >= 0) setIndex(i);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const onKey = (e) => {
    const n = ventures.length;
    let next = null;
    if (e.key === "ArrowRight") next = (index + 1) % n;
    if (e.key === "ArrowLeft") next = (index - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="ventures" className={`ventures tone-${v.tone}`} aria-labelledby="ventures-title">
      {ventures.map((x) => <span key={x.id} id={`venture-${x.id}`} className="anchor" />)}
      <div className="wrap">
        <div className="ventures-head">
          <SplitHeading id="ventures-title" className="h-section" text="Three companies, one way of working." />
          <p className="ventures-intro">
            Trade, consulting and education look like different worlds. I run
            them the same way: find the real problem, pick a sharp strategy,
            then build the product and the team around it.
          </p>
        </div>

        <div className="tabs" role="tablist" aria-label="Ventures" onKeyDown={onKey}>
          {ventures.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={i === index}
              aria-controls={`panel-${x.id}`}
              tabIndex={i === index ? 0 : -1}
              className="tab"
              onClick={() => setIndex(i)}
            >
              <span className="tab-top">
                <i className={`dot dot-${x.tone}`} aria-hidden="true" />
                <span className="tab-name">{x.name}</span>
              </span>
              <span className="tab-role">{x.category}</span>
              <span className="tab-cue" aria-hidden="true">{i === index ? "Showing" : "View"}</span>
            </button>
          ))}
        </div>

        <div
          key={v.id}
          id={`panel-${v.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${v.id}`}
          className="venture-panel"
          tabIndex={0}
        >
          <div className="vp-main">
            <p className="vp-role">{v.role}</p>
            <p className="vp-tagline">{v.tagline}</p>
            <VentureMotif id={v.id} />
          </div>
          <div className="vp-sheet">
            <p className="vp-summary">{v.summary}</p>
            <h3 className="vp-sub">What I drive</h3>
            <ul className="vp-list">
              {v.drives.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <dl className="vp-facts">
              <div><dt>Sector</dt><dd>{v.category}</dd></div>
              <div><dt>Status</dt><dd><i className="live" aria-hidden="true" />{v.since === "Present" ? "Active" : v.since}</dd></div>
            </dl>
            {v.link && (
              <a className="btn btn-ink" href={v.link} target="_blank" rel="noreferrer">Visit {v.name}</a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
