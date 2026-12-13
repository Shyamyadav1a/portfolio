import { skills } from "../data/content";
import SplitHeading from "../components/SplitHeading";

export default function Skills() {
  return (
    <section id="skills" className="section-pad band-soft">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal>Skills</p>
          <SplitHeading>Lead. Build. Analyse. Ship.</SplitHeading>
        </div>

        <div className="skill-list">
          {skills.map((s, i) => (
            <div key={s.title} className="skill-row" data-reveal style={{ "--i": i }}>
              <p className="skill-verb">{s.verb}</p>
              <div>
                <h3>{s.title}</h3>
                <ul className="tag-row">
                  {s.items.map((it, j) => (
                    <li key={it} className="tag" style={{ "--j": j }}>{it}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
