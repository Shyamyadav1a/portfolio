import { skills } from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="section-pad band-soft">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Skills</p>
          <h2>What I bring to the table.</h2>
        </div>

        <div className="skill-grid">
          {skills.map((s, i) => (
            <div key={s.title} className="skill-card" data-reveal style={{ "--i": i % 2 }}>
              <h3>{s.title}</h3>
              <ul className="tag-row">
                {s.items.map((it) => (
                  <li key={it} className="tag">{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
