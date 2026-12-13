import SplitHeading from "../components/SplitHeading";

const STEPS = [
  {
    title: "Diagnose",
    text: "Find the real problem: the market, the numbers and the people it affects.",
  },
  {
    title: "Strategise",
    text: "Choose where to play and how to win, and write it down so the team can act on it.",
  },
  {
    title: "Build",
    text: "Ship the product, the process and the team. Use data and AI where they make the work sharper.",
  },
  {
    title: "Scale",
    text: "Measure what works, cut what doesn't, and grow the parts that compound.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="section-pad approach">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal>How I work</p>
          <SplitHeading>Strategy first, then build.</SplitHeading>
        </div>

        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step" data-reveal style={{ "--i": i }}>
              <span className="step-num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
