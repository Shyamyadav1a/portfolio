import Rail from "./components/Rail";
import Hero from "./sections/Hero";
import Ventures from "./sections/Ventures";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import { useRevealOnScroll } from "./hooks/motion";

export default function App() {
  useRevealOnScroll();
  return (
    <div className="shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <Rail />
      <div className="content">
        <main id="main" tabIndex={-1}>
          <Hero />
          <Ventures />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
