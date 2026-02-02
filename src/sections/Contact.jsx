import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <h2>Ready to Build Scalable Systems?</h2>
        <p className="section-sub">
          Open to collaborations, freelance projects, and full-time engineering roles.
        </p>

        <div className="contact-grid">
          <div className="card contact-card">
            <FaEnvelope className="contact-icon" />
            <h4>Email</h4>
            <p>shyamnitc@gmail.com</p>
          </div>

          <div className="card contact-card">
            <FaLinkedin className="contact-icon" />
            <h4>LinkedIn</h4>
            <a
              href="https://www.linkedin.com/in/shyamyadavb22/"
              target="_blank"
              rel="noreferrer"
            >
              View Profile
            </a>
          </div>

          <div className="card contact-card">
            <FaGithub className="contact-icon" />
            <h4>GitHub</h4>
            <a
              href="https://github.com/Shyamyadav1a"
              target="_blank"
              rel="noreferrer"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
