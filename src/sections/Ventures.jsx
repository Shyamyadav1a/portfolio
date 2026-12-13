import { ventures } from "../data/content";

export default function Ventures() {
  return (
    <section id="ventures" className="ventures" aria-labelledby="ventures-title">
      <div className="block ventures-intro" data-tone="ink" data-label="Ventures" data-note="Three companies, one way of working" data-nav="ventures">
        <h2 id="ventures-title" className="h-section" data-reveal>
          Three companies, one way of working.
        </h2>
        <p className="intro-text" data-reveal>
          Trade, consulting and education look like different worlds. I run
          them the same way: find the real problem, pick a sharp strategy, then
          build the product and the team around it.
        </p>
      </div>

      {ventures.map((v) => (
        <article
          key={v.id}
          id={v.id}
          className="block venture"
          data-tone={v.tone}
          data-label={v.name}
          data-note={v.role}
          data-nav="ventures"
          aria-labelledby={`${v.id}-name`}
        >
          <div className={`venture-card card-${v.tone}`} data-reveal>
            <p className="venture-meta">
              <span>{v.category}</span>
              <span>{v.role}</span>
              <span>{v.since}</span>
            </p>
            <h3 id={`${v.id}-name`} className="venture-name">{v.name}</h3>
            <p className="venture-tagline">{v.tagline}</p>
          </div>
          <div className="venture-detail" data-reveal>
            <p className="venture-summary">{v.summary}</p>
            <div>
              <h4 className="venture-sub">What I drive</h4>
              <ul className="venture-list">
                {v.drives.map((d) => <li key={d}>{d}</li>)}
              </ul>
              {v.link && (
                <a className="text-link" href={v.link} target="_blank" rel="noreferrer">
                  Visit {v.name}
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
