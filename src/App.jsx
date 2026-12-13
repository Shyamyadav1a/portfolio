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
import { useRevealOnScroll } from "./hooks/motion";

export default function App() {
  useRevealOnScroll();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ventures />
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
