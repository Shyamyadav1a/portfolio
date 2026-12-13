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
          <SplitHeading>A founder with an engineer's toolkit.</SplitHeading>
        </div>

        <div className="about-body" data-reveal>
          <p>
            I'm Shyam. I build companies, and I use data and AI to make them
            sharper. At <strong>Yieldport</strong> I'm building a platform that
            makes cross-border trade simpler for buyers and suppliers. At{" "}
            <strong>VyuhanAI</strong> I help businesses turn data and AI into
            strategy they can execute. At <strong>Pi Pursuit</strong>, as
            co-founder and Chief Strategist, I shape how we grow and what we build
            for students.
          </p>
          <p>
            My foundation is engineering. I trained in machine learning at NIT
            Calicut, where I built deep learning models in research and
            forecasting, RAG and analytics systems on my own. That background
            shapes how I lead: decisions grounded in data, and products that
            hold up in the real world.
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
