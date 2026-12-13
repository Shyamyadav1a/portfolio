import portrait from "../assets/Shyam_portfolio.jpg";
import { ventures, links } from "../data/content";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="hero-name" aria-label="Shyam Yadav">
            <span className="line"><span>Shyam</span></span>
            <span className="line"><span>Yadav<i className="hero-dot" aria-hidden="true" /></span></span>
          </h1>
          <p className="hero-lede load" style={{ "--d": "0.55s" }}>
            I build companies where strategy meets data. Founder of Yieldport
            and VyuhanAI, and co-founder and Chief Strategist at Pi Pursuit.
          </p>
          <div className="hero-actions load" style={{ "--d": "0.7s" }}>
            <a href="#ventures" className="btn btn-ink">See my ventures</a>
            <a href={links.resume} className="btn btn-line" target="_blank" rel="noreferrer">
              Read my résumé
            </a>
          </div>
        </div>

        <figure className="hero-photo">
          <img src={portrait} alt="Reading glasses resting on a laptop keyboard in front of code" width="720" height="900" />
          <figcaption>Engineer by training, NIT Calicut. Founder by choice.</figcaption>
        </figure>
      </div>

      <nav className="wrap venture-index" aria-label="My ventures">
        {ventures.map((v) => (
          <a key={v.id} href={`#${v.id}`} className={`vi vi-${v.tone}`}>
            <span className="vi-name">{v.name}</span>
            <span className="vi-role">{v.role}</span>
            <span className="vi-cat">{v.category}</span>
          </a>
        ))}
      </nav>
    </section>
  );
}
