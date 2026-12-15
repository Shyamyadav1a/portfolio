import {
  SiPython, SiTensorflow, SiScikitlearn, SiPandas, SiLangchain, SiFastapi, SiAmazonwebservices, SiDocker,
} from "react-icons/si";
import { ventures, links } from "../data/content";
import ParticleField from "../components/ParticleField";
import TypedText from "../components/TypedText";
import CodeWindow from "../components/CodeWindow";

const PHRASES = ["AI products", "machine learning models", "data pipelines", "companies"];

// x, y as % of the stage; z is depth (bigger floats more with the pointer)
const ICONS = [
  { Icon: SiPython, name: "Python", x: 2, y: 8, z: 1.4 },
  { Icon: SiTensorflow, name: "TensorFlow", x: 88, y: 2, z: 1 },
  { Icon: SiScikitlearn, name: "scikit-learn", x: 96, y: 44, z: 1.6 },
  { Icon: SiPandas, name: "pandas", x: -4, y: 52, z: 0.8 },
  { Icon: SiLangchain, name: "LangChain", x: 62, y: 100, z: 1.2 },
  { Icon: SiFastapi, name: "FastAPI", x: 8, y: 90, z: 1.5 },
  { Icon: SiAmazonwebservices, name: "AWS", x: 48, y: -6, z: 0.7 },
  { Icon: SiDocker, name: "Docker", x: 36, y: 104, z: 1 },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <ParticleField />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-hello load" style={{ "--d": "0.1s" }}>
            <span className="pulse" aria-hidden="true" />
            Founder, strategist and AI engineer
          </p>
          <h1 className="hero-name">
            <span className="line"><span>Shyam</span></span>{" "}
            <span className="line"><span>Yadav</span></span>
          </h1>
          <p className="hero-typed load" style={{ "--d": "0.5s" }}>
            <span className="sr-only">I build AI products, machine learning models, data pipelines and companies.</span>
            <span aria-hidden="true">I build </span>
            <TypedText phrases={PHRASES} />
          </p>
          <p className="hero-lede load" style={{ "--d": "0.6s" }}>
            Founder of Yieldport and VyuhanAI, co-founder and Chief Strategist
            at Pi Pursuit. Engineer by training at NIT Calicut.
          </p>
          <div className="hero-actions load" style={{ "--d": "0.7s" }}>
            <a href="#work" className="btn btn-glow">See my work</a>
            <a href={links.resume} className="btn btn-ghost" target="_blank" rel="noreferrer">
              Read my résumé
            </a>
          </div>
          <ul className="hero-ventures load" style={{ "--d": "0.85s" }} aria-label="My ventures">
            {ventures.map((v) => (
              <li key={v.id}>
                <a href={`#venture-${v.id}`}>
                  <i className={`dot dot-${v.tone}`} aria-hidden="true" />
                  <span><b>{v.name}</b> {v.role}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual load" style={{ "--d": "0.3s" }}>
          <CodeWindow />
          <ul className="tech-orbit" aria-label="Tools I use">
            {ICONS.map((item, i) => {
              const { name, x, y, z } = item;
              const Glyph = item.Icon;
              return (
              <li
                key={name}
                className="tech"
                style={{ left: `${x}%`, top: `${y}%`, "--z": z, "--i": i }}
                title={name}
              >
                <Glyph aria-hidden="true" />
                <span className="sr-only">{name}</span>
              </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="hero-strip" aria-hidden="true">
        <span /><span /><span /><span /><span /><span />
      </div>
    </section>
  );
}
