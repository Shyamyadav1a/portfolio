import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Ventures from "./sections/Ventures";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import AskShyam from "./components/AskShyam";
import { useRevealOnScroll, usePointerEffects } from "./hooks/motion";
import CommandMenu from "./components/CommandMenu";
import Now from "./sections/Now";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

export default function App() {
  useRevealOnScroll();
  usePointerEffects();
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ventures />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Now />
        <Contact />
      </main>
      <Footer />
      <AskShyam />
      <CommandMenu />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
