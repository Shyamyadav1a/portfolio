import { experience, achievements } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="section-pad band-soft">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Experience</p>
          <h2>From research to running companies.</h2>
        </div>

        <div className="exp-layout">
          <ol className="timeline" data-reveal>
            {experience.map((e, i) => (
              <li key={e.title} className="timeline-item" style={{ "--i": i }}>
                <span className="timeline-dot" aria-hidden="true" />
                <p className="timeline-when">{e.when}</p>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </li>
            ))}
          </ol>

          <aside className="achievements" data-reveal aria-labelledby="ach-title">
            <h3 id="ach-title">Achievements & certifications</h3>
            <ul>
              {achievements.map((a) => (
                <li key={a.title}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                  <span>
                    <strong>{a.title}</strong>
                    <span>{a.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
