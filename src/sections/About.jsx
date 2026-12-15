import { principles, stats } from "../data/content";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-head">
            <h2 className="h-section" data-reveal>An engineer who builds companies.</h2>
            <dl className="profile" data-reveal>
              <div><dt>Trained at</dt><dd>NIT Calicut</dd></div>
              <div><dt>Building</dt><dd>Yieldport, VyuhanAI, Pi Pursuit</dd></div>
              <div><dt>Works across</dt><dd>Trade, consulting, education</dd></div>
              <div><dt>Toolkit</dt><dd>Strategy, ML, GenAI, analytics</dd></div>
            </dl>
          </div>
          <div className="about-body" data-reveal>
            <p className="about-lead">
              I started as an engineer who liked models. I stayed because I
              liked what models could change.
            </p>
            <p>
              At NIT Calicut I built deep learning models in a research lab,
              then forecasting, RAG and analytics systems of my own. Along the
              way I noticed that the hardest problems were rarely technical.
              They were about strategy: what to build, for whom, and why now.
            </p>
            <p>
              So I started building companies. Yieldport makes cross-border
              trade simpler for buyers and suppliers. VyuhanAI helps businesses
              turn data and AI into strategy they can execute. At Pi Pursuit I
              shape how we grow and what we build for students.
            </p>
          </div>
        </div>

        <div className="principles">
          <h3 className="principles-title" data-reveal>
            The best companies are built where a clear strategy meets honest
            data. Here's how I work.
          </h3>
          <ul className="principles-list">
            {principles.map((p) => (
              <li key={p.title} className={`principle pr-${p.tone}`} data-reveal>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <dl className="figures" data-reveal>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.prefix ?? ""}{s.value}{s.suffix}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
