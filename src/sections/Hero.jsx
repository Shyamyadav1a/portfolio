import { ventures, links } from "../data/content";

const SPICES = ["turmeric", "chilli", "cumin", "rice", "wheat", "pulses"];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-stripes" aria-hidden="true">
        {SPICES.map((s, i) => (
          <span key={s} className={`stripe s-${s}`} style={{ "--i": i }}><b>{s[0].toUpperCase() + s.slice(1)}</b></span>
        ))}
      </div>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="hero-name">
            <span className="line"><span>Shyam</span></span>{" "}
            <span className="line"><span>Yadav</span></span>
          </h1>
          <p className="hero-lede load" style={{ "--d": "0.6s" }}>
            I build companies where strategy meets data. Engineer by training
            at NIT Calicut, founder by choice.
          </p>
          <div className="hero-actions load" style={{ "--d": "0.75s" }}>
            <a href="#ventures" className="btn btn-ink">See my ventures</a>
            <a href={links.resume} className="btn btn-line" target="_blank" rel="noreferrer">
              Read my résumé
            </a>
          </div>
        </div>

        <div className="board load" style={{ "--d": "0.9s" }}>
          <div className="board-head">
            <h2 className="board-title">Now building</h2>
            <p className="board-sub">Three companies, run on one playbook</p>
          </div>
          <table className="board-table">
            <thead>
              <tr>
                <th scope="col">Company</th>
                <th scope="col">Sector</th>
                <th scope="col">My role</th>
              </tr>
            </thead>
            <tbody>
              {ventures.map((v) => (
                <tr key={v.id}>
                  <th scope="row">
                    <a href={`#venture-${v.id}`} className="board-link">
                      <i className={`dot dot-${v.tone}`} aria-hidden="true" />
                      {v.name}
                    </a>
                  </th>
                  <td>{v.category}</td>
                  <td>{v.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
