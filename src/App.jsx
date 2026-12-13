import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Ventures from "./sections/Ventures";
import About from "./sections/About";
import Approach from "./sections/Approach";
import ScrollProgress from "./components/ScrollProgress";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import Manifesto from "./sections/Manifesto";
import Intro from "./components/Intro";
import { useRevealOnScroll, useMagnetic } from "./hooks/motion";

export default function App() {
  useRevealOnScroll();
  useMagnetic();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Intro />
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ventures />
        <Manifesto />
        <About />
        <Approach />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
