import { experience, achievements } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="block experience" data-tone="wheat" data-label="Experience" data-note="From the lab to the founder's seat" data-nav="experience">
      <div className="exp-grid">
        <div>
          <h2 className="h-section" data-reveal>From the research lab to the founder's seat.</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.title} className={e.when === "Now" ? "is-now" : ""} data-reveal>
                <p className="tl-when">{e.when}</p>
                <h3 className="tl-title">{e.title}</h3>
                <p className="tl-text">{e.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="creds" aria-labelledby="creds-title" data-reveal>
          <h3 id="creds-title">Certifications and results</h3>
          <ul>
            {achievements.map((a) => (
              <li key={a.title}>
                <strong>{a.title}</strong>
                <span>{a.detail}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
