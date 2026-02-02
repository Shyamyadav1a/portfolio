import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaFileDownload } from "react-icons/fa";
import heroImage from "../assets/Shyam_portfolio.jpg";

export default function Hero() {
  const words = [
    "Generative AI",
    "Deep Learning",
    "Time Series Forecasting",
    "Machine Learning Systems",
    "Applied Artificial Intelligence",
  ];

  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (!isDeleting && charIndex < currentWord.length) {
      timeout = setTimeout(() => {
        setText(currentWord.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 80);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setText(currentWord.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 50);
    } else if (!isDeleting && charIndex === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex, words]);

  return (
    <section className="hero-section">
      <div className="container hero-grid">
        
        {/* LEFT CONTENT */}
        <div>
          <p className="hero-greet">HELLO!</p>

          <h1 className="hero-name">
            I'm <span className="gradient-text">Shyam</span>
          </h1>

          <h2 className="hero-role">
            Aspiring Data Scientist & Machine Learning Engineer
          </h2>

          <p className="hero-desc">
            I am driven by the challenge of transforming raw data into meaningful
            insights and scalable, real-world solutions using data science,
            machine learning, and applied artificial intelligence.
          </p>

          <div className="hero-actions">
            <a
              className="btn"
              href="https://drive.google.com/file/d/1i1ARrrzXjt9zUAYne4xF9DDe6py_ECmT/view"
              target="_blank"
              rel="noreferrer"
            >
              <FaFileDownload /> Resume
            </a>

            <a
              className="btn outline"
              href="https://github.com/Shyamyadav1a"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              className="btn outline"
              href="https://www.linkedin.com/in/shyamyadavb22/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image">
          
          {/* TYPING CODE COMMENT */}
          <div className="hero-typing">
            <span className="comment">// I specialize in </span>
            <span className="typed-text">{text}</span>
            <span className="cursor">|</span>
          </div>

          <img src={heroImage} alt="Shyam developer workspace" />
        </div>
      </div>
    </section>
  );
}

