import {
  SiPython, SiTensorflow, SiScikitlearn, SiPandas, SiLangchain, SiFastapi, SiAmazonwebservices, SiDocker,
} from "react-icons/si";
import { TbSparkles } from "react-icons/tb";
import { links, stats } from "../data/content";
import ParticleField from "../components/ParticleField";
import TypedText from "../components/TypedText";
import CountUp from "../components/CountUp";
import CodeWindow from "../components/CodeWindow";

const PHRASES = ["AI products", "machine learning models", "data pipelines", "companies"];

// x, y as % of the stage; z is depth (bigger floats more with the pointer)
// Each logo keeps its brand colour on a light tile so it reads at a glance.
const ICONS = [
  { Icon: SiPython, name: "Python", color: "#3776AB", x: 4, y: 6, z: 1.4 },
  { Icon: SiAmazonwebservices, name: "AWS", color: "#232F3E", x: 46, y: -2, z: 0.7 },
  { Icon: SiTensorflow, name: "TensorFlow", color: "#FF6F00", x: 90, y: 4, z: 1 },
  { Icon: SiPandas, name: "pandas", color: "#150458", x: -2, y: 50, z: 0.8 },
  { Icon: SiScikitlearn, name: "scikit-learn", color: "#F7931E", x: 98, y: 46, z: 1.6 },
  { Icon: SiFastapi, name: "FastAPI", color: "#009688", x: 6, y: 94, z: 1.5 },
  { Icon: SiDocker, name: "Docker", color: "#2496ED", x: 38, y: 102, z: 1 },
  { Icon: SiLangchain, name: "LangChain", color: "#1C3C3C", x: 62, y: 102, z: 1.2 },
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
            <span className="line"><span>Shyam Yadav</span></span>
          </h1>
          <p className="hero-typed load" style={{ "--d": "0.5s" }}>
            <span className="sr-only">I build AI products, machine learning models, data pipelines and companies.</span>
            <span aria-hidden="true" className="typed-lead">I build</span>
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
            <button
              type="button"
              className="btn btn-ask"
              onClick={() => window.dispatchEvent(new Event("ask-shyam:open"))}
            >
              <TbSparkles aria-hidden="true" /> Ask my AI
            </button>
          </div>
          <dl className="hero-stats load" style={{ "--d": "0.85s" }}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.prefix}<CountUp to={s.value} />{s.suffix}</dd>
              </div>
            ))}
          </dl>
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
                style={{ left: `${x}%`, top: `${y}%`, "--z": z, "--i": i, color: item.color }}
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
    </section>
  );
}
