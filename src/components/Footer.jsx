import { Monogram } from "./Navbar";
import { links } from "../data/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <a href="#top" className="brand" aria-label="Back to top">
          <Monogram className="monogram-light" />
          <span className="brand-name">Shyam Yadav</span>
        </a>
        <p>Founder of Yieldport and VyuhanAI. Co-founder of Pi Pursuit.</p>
        <ul className="footer-links">
          <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={links.resume} target="_blank" rel="noreferrer">Résumé</a></li>
        </ul>
        <p className="footer-copy">© {new Date().getFullYear()} Shyam Yadav</p>
      </div>
    </footer>
  );
}
