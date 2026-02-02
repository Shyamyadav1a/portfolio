export default function About() {
  return (
    <section id="about">
      <div className="container about-grid">
        {/* LEFT */}
        <div>
          <h2>About Me</h2>

          <p>
            I am Shyam, an aspiring Data Scientist and Machine Learning Engineer
            with strong hands-on experience in data analysis, predictive modeling,
            and applied artificial intelligence.
          </p>

          <p>
            My work spans the end-to-end data lifecycle-from data extraction,
            cleaning, and exploratory analysis to feature engineering and building
            machine learning models for forecasting, analytics, and intelligent systems.
          </p>

          <p>
            I am actively seeking opportunities where I can contribute as a
            Data Scientist, Machine Learning Engineer, or Software Development Engineer,
            while continuously growing in applied AI and large-scale systems.
          </p>
        </div>

        {/* RIGHT */}
        <div className="about-cards">
          <div className="card">
            <strong>Profile:</strong>
            <p>Generative AI & Machine Learning Engineer</p>
          </div>

          <div className="card">
            <strong>Primary Focus:</strong>
            <p>ML, AI, NLP, RAG Pipelines, & Predictive Analytics</p>
          </div>

          <div className="card">
            <strong>Tech Stack:</strong>
            <p>Python, TensorFlow, Scikit-Learn, LangChain, Git, AWS</p>
          </div>

          <div className="card">
            <strong>Goal:</strong>
            <p>Building scalable AI agents & data-driven solutions</p>
          </div>
        </div>
      </div>
    </section>
  );
}
