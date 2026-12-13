import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from "react-icons/fa";
import { links, intents } from "../data/content";
import SplitHeading from "../components/SplitHeading";

export default function Contact() {
  return (
    <section id="contact" className="band-dark section-pad">
      <div className="container">
        <div className="contact-layout">
          <div>
            <p className="eyebrow" data-reveal>Contact</p>
            <SplitHeading>Got a problem worth solving?</SplitHeading>
            <p className="section-sub" data-reveal style={{ "--i": 2 }}>
              Whether it's a trade deal, a strategy question or a partnership
              in education, I reply to every serious message.
            </p>
            <a className="btn btn-light magnetic" href={`mailto:${links.email}`}>
              Email me <FaArrowRight aria-hidden="true" className="btn-arrow" />
            </a>
          </div>

          <ul className="contact-list" data-reveal style={{ "--i": 2 }}>
            <li>
              <a href={`mailto:${links.email}`}>
                <FaEnvelope aria-hidden="true" />
                <span><span className="cl-k">Email</span>{links.email}</span>
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedin aria-hidden="true" />
                <span><span className="cl-k">LinkedIn</span>shyamyadavb22</span>
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden="true" />
                <span><span className="cl-k">GitHub</span>Shyamyadav1a</span>
              </a>
            </li>
          </ul>
        </div>

        <ul className="intents">
          {intents.map((it, i) => (
            <li key={it.label} data-reveal style={{ "--i": i }}>
              <a className="intent" href={`mailto:${links.email}?subject=${encodeURIComponent(it.subject)}`}>
                <span className="intent-label">{it.label}</span>
                <span className="intent-text">{it.text}</span>
                <FaArrowRight aria-hidden="true" className="intent-arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
