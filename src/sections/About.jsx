import { manifesto, stats } from "../data/content";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="wrap">
        <blockquote className="belief" data-reveal>
          <p>{manifesto}</p>
        </blockquote>

        <div className="about-grid">
          <h2 className="h-section" data-reveal>An engineer who builds companies.</h2>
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
