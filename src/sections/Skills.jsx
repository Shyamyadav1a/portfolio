import { skills } from "../data/content";
import { TECH, BELT, BELT_LABEL } from "../data/techIcons";
import { TechIcon } from "../components/TechIcon";
import SplitHeading from "../components/SplitHeading";

function Belt() {
  const items = BELT.filter((n) => TECH[n]);
  return (
    <div className="belt" aria-hidden="true">
      <div className="belt-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="belt-row">
            {items.map((n) => (
              <li key={n} className="belt-item">
                <TechIcon name={n} />
                <span>{BELT_LABEL[n] ?? n}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="wrap">
        <div className="skills-head">
          <SplitHeading className="h-section" text="What I bring to a team." />
          <p className="intro-text" data-reveal>
            Half strategist, half engineer. I can set the direction and then
            build the first version myself.
          </p>
        </div>
      </div>

      <Belt />

      <div className="wrap">
        <div className="skills-grid">
          {skills.map((s) => (
            <div key={s.verb} className="skill" data-reveal>
              <p className="skill-verb">{s.verb}</p>
              <h3 className="skill-title">{s.title}</h3>
              <ul className="skill-items">
                {s.items.map((i) => (
                  <li key={i} className={TECH[i]?.logo ? "is-logo" : ""}>
                    <TechIcon name={i} />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
