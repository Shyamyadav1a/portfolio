export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2>Projects</h2>
        <p className="section-sub">
          A collection of scalable AI solutions, predictive engines, and production-grade systems built to solve real-world challenges.
        </p>

        <div className="projects-grid">
          <Project
            title="Supply Chain Demand Forecasting"
            tech="Python • XGBoost • Time Series"
            desc="Developed forecasting models on the M5 dataset to improve inventory planning and procurement decisions."
            link="https://github.com/Shyamyadav1a/supply-chain-demand-forecasting"
          />

          <Project
            title="Vendor Performance Analysis"
            tech="SQL • Python • Power BI"
            desc="Analyzed vendor profitability and inventory risks, delivering actionable insights through dashboards."
            link="https://github.com/Shyamyadav1a/Vender_performance"
          />

          <Project
            title="Plant Disease Multimodal AI"
            tech="CNN • Transfer Learning • Explainable AI"
            desc="Building an explainable deep learning system for automated disease detection."
            link="https://github.com/Shyamyadav1a/plant-disease-multimodal-ai"
          />

          <Project
            title="RAG-Based Medical Chatbot"
            tech="LangChain • Gemini API • Vector Search"
            desc="Designed a retrieval-augmented chatbot for accurate, context-aware medical responses."
            link="https://github.com/Shyamyadav1a"
          />

          <Project
            title="Stock Price Prediction AI"
            tech="Python • Time Series • ML"
            desc="Implemented a time-series pipeline to analyze stock trends and forecasting challenges."
            link="https://github.com/Shyamyadav1a/stockpredictionai"
          />
        </div>
      </div>
    </section>
  );
}

function Project({ title, tech, desc, link }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p className="tech">{tech}</p>
      <p>{desc}</p>
      <a href={link} target="_blank">View GitHub →</a>
    </div>
  );
}
