import { skills } from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="block skills" data-tone="ink" data-label="Skills" data-note="What I bring to a team" data-nav="skills">
      <div>
        <h2 className="h-section" data-reveal>What I bring to a team.</h2>
        <div className="skills-grid">
          {skills.map((s) => (
            <div key={s.verb} className="skill" data-reveal>
              <p className="skill-verb" aria-hidden="true">{s.verb}</p>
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
