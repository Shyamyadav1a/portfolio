import photo from "../assets/Shyam_portfolio.jpg";
import { links, stats } from "../data/content";

export default function Hero() {
  return (
    <section id="top" className="block hero" data-tone="red" data-label="Shyam Yadav" data-note="Founder and strategist" data-nav="top">
      <h1 className="hero-title">
        <span className="line"><span>I build companies</span></span>{" "}
        <span className="line"><span>where strategy</span></span>{" "}
        <span className="line"><span>meets data.</span></span>
      </h1>
      <p className="hero-lede load" style={{ "--d": "0.5s" }}>
        I'm Shyam Yadav, founder of Yieldport and VyuhanAI, and co-founder and
        Chief Strategist at Pi Pursuit. I trained as an engineer at NIT Calicut
        and now spend my time deciding what to build, and why.
      </p>
      <div className="hero-actions load" style={{ "--d": "0.65s" }}>
        <a href="#ventures" className="btn btn-ink">See my ventures</a>
        <a href={links.resume} className="btn btn-line" target="_blank" rel="noreferrer">
          Read my résumé
        </a>
      </div>

      <figure className="hero-photo">
        <img src={photo} alt="Reading glasses resting on a laptop keyboard in front of code" width="1600" height="1067" />
      </figure>

      <dl className="figures">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.prefix ?? ""}{s.value}{s.suffix}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
