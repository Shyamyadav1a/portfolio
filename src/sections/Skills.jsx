import { skills } from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="wrap">
        <div className="skills-head">
          <h2 className="h-section" data-reveal>What I bring to a team.</h2>
          <p className="intro-text" data-reveal>
            Half strategist, half engineer. I can set the direction and then
            build the first version myself.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((s) => (
            <div key={s.verb} className="skill" data-reveal>
              <p className="skill-verb">{s.verb}</p>
              <h3 className="skill-title">{s.title}</h3>
              <ul>
                {s.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
