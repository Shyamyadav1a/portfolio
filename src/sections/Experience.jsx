import { experience, achievements } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="wrap">
        <div className="exp-head">
          <h2 className="h-section" data-reveal>From the research lab to the founder's seat.</h2>
          <p className="exp-intro" data-reveal>Most recent first.</p>
        </div>

        <div className="ledger" data-reveal>
          <table className="ledger-table">
            <thead>
              <tr>
                <th scope="col">Role</th>
                <th scope="col">What I did</th>
                <th scope="col">When</th>
              </tr>
            </thead>
            <tbody>
              {experience.map((e) => (
                <tr key={e.title}>
                  <th scope="row">{e.title}</th>
                  <td>{e.text}</td>
                  <td>
                    <span className={`status${e.when === "Now" ? " is-now" : ""}`}>{e.when}</span>
                  </td>
                </tr>
              ))}
            </tbody>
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
