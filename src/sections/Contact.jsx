import SplitHeading from "../components/SplitHeading";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from "react-icons/fa";
import { links } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="band-dark section-pad">
      <div className="container contact-layout" data-reveal>
        <div>
          <p className="eyebrow">Contact</p>
          <SplitHeading>Let's build something together.</SplitHeading>
          <p className="section-sub">
            Open to partnerships, consulting work through VyuhanAI, trade
            enquiries for Yieldport, and conversations about AI and education.
          </p>
          <a className="btn btn-light" href={`mailto:${links.email}`}>
            Email me <FaArrowRight aria-hidden="true" className="btn-arrow" />
          </a>
        </div>

        <ul className="contact-list">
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
    </section>
  );
}
