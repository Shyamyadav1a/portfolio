export default function Experience() {
  return (
    <section id="experience">
      <div className="container">

        <h2>Experience & Achievements</h2>

        <div className="projects-grid">

          {/* Experience Card */}
          <div className="card">
            <h3>Experience & Leadership</h3>

            <div className="exp-item">
              <strong>MLResearch Intern-NIT Calicut</strong>
              <p>Developed hybrid CNN-RF models for sequence analysis, handling data preprocessing for 75K+ samples and optimizing hyperparameters to secure 85% validation accuracy.</p>
            </div>

            <div className="exp-item">
              <strong>Placement Coordinator-Centre for Career Development, NIT Calicut</strong>
              <p>Coordinated placement processes, recruiter communication, and data tracking for large-scale hiring drives.</p>
            </div>

            
          </div>

          {/* Achievements Card */}
          <div className="card">
            <h3>Achievements & Certifications</h3>

            <ul className="achievements-list">
              <li>Oracle Certified Generative AI Professional LLMs, RAG Architectures & Prompt Engineering</li>
             
              <li>HackerRank SQL Certification Complex Joins, Subqueries & Optimization</li>
              <li>Power BI Data Analyst Certification Data Modeling, DAX & Business Dashboards</li>
               <li>Top 5% in JEE Mains (National Level) Top percentile of 1M+ aspirants</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

