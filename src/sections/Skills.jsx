export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2>Skills</h2>

        <div className="skills-block">
          <Skill title="Data Science & Analytics">
            EDA, Statistical Analysis, Hypothesis Testing,
            Time Series, Feature Engineering, Predictive Analytics, Business Intelligence
          </Skill>

          <Skill title="AI & Deep Learning">
            GenAI, LLMs, RAG Pipelines, AI Agents, Deep Learning, CNN, LSTM, Transformers, NLP, Semantic Search, Word Embeddings, LangChain, Prompt Engineering
          </Skill>

          <Skill title="Software Development">
            Python, SQL, C/C++, JavaScript,
            OOP, Data Structures & Algorithms, FastAPI, Backend Integration
          </Skill>

          <Skill title="Tools & Platforms">
            Pandas, NumPy, Scikit-learn, TensorFlow, Power BI, Git, GitHub, VS Code, Jupyter, AWS, Docker, LangChain, LangGraph
          </Skill>
        </div>
      </div>
    </section>
  );
}

function Skill({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
