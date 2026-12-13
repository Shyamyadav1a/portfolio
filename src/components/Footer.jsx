import { LogoMark } from "./Navbar";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <svg className="wordmark" viewBox="0 0 1000 190" aria-hidden="true" focusable="false">
          <text x="2" y="140" textLength="992" lengthAdjust="spacingAndGlyphs">Shyam Yadav</text>
        </svg>
        <div className="footer-inner">
          <a href="#top" className="brand" aria-label="Back to top">
            <LogoMark size={24} inverted />
            <span>Shyam Yadav</span>
          </a>
          <p>Founder of Yieldport and VyuhanAI · Co-founder of Pi Pursuit</p>
          <p>© {new Date().getFullYear()} Shyam Yadav</p>
        </div>
      </div>
    </footer>
  );
}
