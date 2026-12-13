import { LogoMark } from "./Navbar";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#top" className="brand" aria-label="Back to top">
          <LogoMark size={24} inverted />
          <span>Shyam Yadav</span>
        </a>
        <p>Founder of Yieldport and VyuhanAI · Co-founder of Pi Pursuit</p>
        <p>© {new Date().getFullYear()} Shyam Yadav</p>
      </div>
    </footer>
  );
}
