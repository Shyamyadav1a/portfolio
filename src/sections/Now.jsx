import { ventures, now, nowUpdated } from "../data/content";
import SplitHeading from "../components/SplitHeading";

export default function Now() {
  return (
    <section id="now" className="section now">
      <div className="wrap">
        <div className="now-head" data-reveal>
          <p className="now-badge"><span className="pulse" aria-hidden="true" /> Updated {nowUpdated}</p>
          <SplitHeading className="h-section" text="What I'm building this month." />
        </div>
        <ul className="now-grid">
          {now.map((n, i) => {
            const v = ventures.find((x) => x.id === n.venture);
            return (
              <li key={n.venture} className="now-card" data-reveal style={{ "--i": i }}>
                <a href={`#venture-${v.id}`}>
                  <span className="now-venture">
                    <i className={`dot dot-${v.tone}`} aria-hidden="true" />
                    {v.name}
                  </span>
                  <strong>{n.focus}</strong>
                  <span className="now-detail">{n.detail}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
