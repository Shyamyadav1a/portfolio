import { links } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="spice-strip" aria-hidden="true">
        <span /><span /><span /><span /><span /><span />
      </div>
      <div className="wrap footer-inner">
        <p>Founder of Yieldport and VyuhanAI. Co-founder of Pi Pursuit.</p>
        <ul>
          <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={links.resume} target="_blank" rel="noreferrer">Résumé</a></li>
          <li><a href="#top">Back to top</a></li>
        </ul>
        <p>© {new Date().getFullYear()} Shyam Yadav</p>
      </div>
    </footer>
  );
}
