import { experience, achievements, ventures } from "../data/content";
import SplitHeading from "../components/SplitHeading";

const groups = [
  { label: "Building now", rows: experience.filter((e) => e.when === "Now") },
  { label: "Before that", rows: experience.filter((e) => e.when !== "Now") },
];

const toneFor = (title) => ventures.find((v) => title.includes(v.name))?.tone;

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="wrap">
        <div className="exp-head">
          <SplitHeading className="h-section" text="From the research lab to the founder's seat." />
          <p className="exp-intro" data-reveal>Three companies today, built on research and operations work at NIT Calicut.</p>
        </div>

        <div className="ledger" data-reveal>
          <table className="ledger-table">
            <thead>
              <tr>
                <th scope="col">Role</th>
                <th scope="col">What I did</th>
              </tr>
            </thead>
            {groups.map((g) => (
              <tbody key={g.label}>
                <tr className="ledger-group">
                  <th scope="colgroup" colSpan={2}>{g.label}</th>
                </tr>
                {g.rows.map((e) => (
                  <tr key={e.title}>
                    <th scope="row">
                      <span className="ledger-role">
                        {toneFor(e.title) && <i className={`dot dot-${toneFor(e.title)}`} aria-hidden="true" />}
                        <span>
                          {e.title}
                          {e.when !== "Now" && <span className="ledger-where">{e.when}</span>}
                        </span>
                      </span>
                    </th>
                    <td>{e.text}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        <div className="creds" data-reveal>
          <h3 className="creds-title">Certifications and results</h3>
          <ul>
            {achievements.map((a) => (
              <li key={a.title}>
                <strong>{a.title}</strong>
                <span>{a.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
