import { ventures } from "../data/content";

export default function Ventures() {
  return (
    <section id="ventures" className="ventures" aria-labelledby="ventures-title">
      <div className="wrap ventures-intro">
        <h2 id="ventures-title" className="h-section" data-reveal>
          Three companies, one way of working.
        </h2>
        <p className="intro-text" data-reveal>
          Trade, consulting and education look like different worlds. I run
          them the same way: find the real problem, pick a sharp strategy, then
          build the product and the team around it.
        </p>
      </div>

      <div className="stack">
        {ventures.map((v) => (
          <article key={v.id} id={v.id} className={`panel panel-${v.tone}`} aria-labelledby={`${v.id}-name`}>
            <div className="wrap panel-inner">
              <header className="panel-head">
                <p className="panel-meta">
                  <span>{v.category}</span>
                  <span>{v.role}</span>
                </p>
                <h3 id={`${v.id}-name`} className="panel-name">{v.name}</h3>
              </header>
              <div className="panel-body">
                <p className="panel-tagline">{v.tagline}</p>
                <p className="panel-summary">{v.summary}</p>
                <h4 className="panel-sub">What I drive</h4>
                <ul className="panel-list">
                  {v.drives.map((d) => <li key={d}>{d}</li>)}
                </ul>
                {v.link && (
                  <a className="btn btn-on" href={v.link} target="_blank" rel="noreferrer">
                    Visit {v.name}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
