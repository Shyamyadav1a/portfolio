import SplitHeading from "../components/SplitHeading";
const FACTS = [
  { k: "Roles", v: "Founder, Co-founder, Chief Strategist" },
  { k: "Industries", v: "Trade, consulting, education" },
  { k: "Toolkit", v: "Strategy, ML, GenAI, analytics" },
  { k: "Trained at", v: "NIT Calicut" },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container about-layout">
        <div className="about-head">
          <p className="eyebrow" data-reveal>About</p>
          <SplitHeading>An engineer who builds companies.</SplitHeading>
        </div>

        <div className="about-body" data-reveal>
          <p className="about-lead">
            I started as an engineer who liked models. I stayed because I liked
            what models could change.
          </p>
          <p>
            At NIT Calicut I built deep learning models in a research lab, then
            forecasting, RAG and analytics systems of my own. Along the way I
            noticed that the hardest problems were rarely technical. They were
            about strategy: what to build, for whom, and why now.
          </p>
          <p>
            So I started building companies. <strong>Yieldport</strong> makes
            cross-border trade simpler for buyers and suppliers.{" "}
            <strong>VyuhanAI</strong> helps businesses turn data and AI into
            strategy they can execute. At <strong>Pi Pursuit</strong>, as
            co-founder and Chief Strategist, I shape how we grow and what we
            build for students. Each one runs on the same habit: decisions
            grounded in data, and products that hold up in the real world.
          </p>

          <dl className="facts">
            {FACTS.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
