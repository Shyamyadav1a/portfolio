// All editable copy for the site lives here.
// Venture details marked "PLACEHOLDER" are drafts: replace them with real
// start years, links and wins when you have them.

export const ventures = [
  {
    id: "yieldport",
    tone: "turmeric",
    name: "Yieldport",
    role: "Founder",
    category: "Import & Export",
    since: "Present", // PLACEHOLDER: e.g. "2024 – Present"
    tagline: "Cross-border trade, without the guesswork.",
    summary:
      "Buyers struggle to find suppliers they can trust, and suppliers struggle to reach serious buyers. Yieldport connects the two, verifies who's on each side, and carries a deal from first quote to final shipment.",
    drives: [
      "Platform vision and product roadmap",
      "Building a verified supplier network",
      "Trade partnerships and logistics",
    ],
    link: null, // PLACEHOLDER: e.g. "https://yieldport.com"
  },
  {
    id: "vyuhanai",
    tone: "red",
    name: "VyuhanAI",
    role: "Founder",
    category: "Strategy & AI Consulting",
    since: "Present", // PLACEHOLDER
    tagline: "Strategy you can act on, AI that holds up.",
    summary:
      "Vyuha means formation: the arrangement that wins the battle. VyuhanAI helps businesses find where data and AI actually move the numbers, then designs and delivers the systems to get there.",
    drives: [
      "AI and data strategy for clients",
      "Solution design and delivery",
      "Growing the consulting practice",
    ],
    link: null, // PLACEHOLDER
  },
  {
    id: "pipursuit",
    tone: "cumin",
    name: "Pi Pursuit",
    role: "Co-founder & Chief Strategist",
    category: "EdTech",
    since: "Present", // PLACEHOLDER
    tagline: "Serious learning for students who want more.",
    summary:
      "An edtech platform for ambitious students who want depth, not shortcuts. As Chief Strategist I decide where we compete, how we grow, and what we build next.",
    drives: [
      "Growth and go-to-market strategy",
      "Product direction and roadmap",
      "Partnerships with schools and institutions",
    ],
    link: null, // PLACEHOLDER
  },
];


export const stats = [
  { value: 3, suffix: "", label: "Ventures founded" },
  { value: 5, suffix: "+", label: "AI and data systems built" },
  { value: 75, suffix: "K+", label: "Samples modelled in research" },
  { value: 5, suffix: "%", prefix: "Top ", label: "JEE Mains, out of 1M+" },
];

export const manifesto =
  "The best companies are built where a clear strategy meets honest data. I start with the problem, not the technology. I make decisions with numbers, ship before it's perfect, and use AI where it actually earns its place.";

export const principles = [
  { tone: "turmeric", title: "Start with the problem", text: "Not the technology. The tool comes after I know what hurts and for whom." },
  { tone: "red", title: "Decide with numbers", text: "Opinions are a starting point. Data settles the argument." },
  { tone: "cumin", title: "Ship before it's perfect", text: "Real users teach more than another week of polishing." },
  { tone: "wheat", title: "Use AI where it earns its place", text: "If a spreadsheet does the job, the spreadsheet wins." },
];

export const experience = [
  {
    when: "Now",
    title: "Founder, Yieldport",
    text: "Building a B2B import–export platform that connects buyers with verified suppliers and runs deals end to end.",
  },
  {
    when: "Now",
    title: "Founder, VyuhanAI",
    text: "Running a consulting firm that turns data and AI into strategy and systems clients can execute.",
  },
  {
    when: "Now",
    title: "Co-founder & Chief Strategist, Pi Pursuit",
    text: "Owning growth, product direction and partnerships for an edtech platform.",
  },
  {
    when: "NIT Calicut",
    title: "Machine Learning Research Intern",
    text: "Built hybrid CNN–Random Forest models for sequence analysis. Prepared 75K+ samples and tuned the models to 85% validation accuracy.",
  },
  {
    when: "NIT Calicut",
    title: "Placement Coordinator, Centre for Career Development",
    text: "Ran placement logistics, recruiter communication and data tracking for large campus hiring drives. This was my first lesson in operations at scale.",
  },
];

export const achievements = [
  {
    title: "Oracle Certified Generative AI Professional",
    detail: "LLMs, RAG architectures and prompt engineering",
  },
  {
    title: "HackerRank SQL Certification",
    detail: "Complex joins, subqueries and query optimization",
  },
  {
    title: "Power BI Data Analyst Certification",
    detail: "Data modeling, DAX and business dashboards",
  },
  {
    title: "Top 5% in JEE Mains",
    detail: "National entrance exam, 1M+ candidates",
  },
];

export const projectFilters = ["All", "Forecasting", "GenAI", "Analytics", "Deep Learning"];

export const projects = [
  {
    title: "Supply Chain Demand Forecasting",
    category: "Forecasting",
    tech: ["Python", "XGBoost", "Time Series"],
    desc: "Forecasting models trained on the M5 retail dataset to predict demand at the item and store level.",
    impact: "Better forecasts mean leaner inventory and fewer stock-outs, the same problem Yieldport solves for traders.",
    link: "https://github.com/Shyamyadav1a/supply-chain-demand-forecasting",
  },
  {
    title: "RAG-Based Medical Chatbot",
    category: "GenAI",
    tech: ["LangChain", "Gemini API", "Vector Search"],
    desc: "A retrieval-augmented chatbot that answers medical questions from trusted sources, with context.",
    impact: "Grounds LLM answers in real documents to cut hallucinations where accuracy matters most.",
    link: "https://github.com/Shyamyadav1a",
  },
  {
    title: "Vendor Performance Analysis",
    category: "Analytics",
    tech: ["SQL", "Python", "Power BI"],
    desc: "An end-to-end analysis of vendor profitability, sales velocity and inventory risk.",
    impact: "Turns raw purchase data into dashboards that tell procurement teams who to scale and who to drop.",
    link: "https://github.com/Shyamyadav1a/Vender_performance",
  },
  {
    title: "Plant Disease Multimodal AI",
    category: "Deep Learning",
    tech: ["CNN", "Transfer Learning", "Explainable AI"],
    desc: "A deep learning system that detects plant diseases from images and explains its reasoning.",
    impact: "Explainability builds the trust farmers and agronomists need before acting on a model.",
    link: "https://github.com/Shyamyadav1a/plant-disease-multimodal-ai",
  },
  {
    title: "Stock Price Prediction AI",
    category: "Forecasting",
    tech: ["Python", "Time Series", "ML"],
    desc: "A time-series pipeline that models stock trends and tests how far forecasting can go.",
    impact: "A hands-on study of noisy, non-stationary data, and of being honest about a model's limits.",
    link: "https://github.com/Shyamyadav1a/stockpredictionai",
  },
];

export const skills = [
  {
    verb: "Lead",
    title: "Strategy & venture building",
    items: ["Business strategy", "Go-to-market", "Product roadmaps", "Partnerships", "Operations", "Team building"],
  },
  {
    verb: "Build",
    title: "AI & machine learning",
    items: ["GenAI & LLMs", "RAG pipelines", "AI agents", "LangChain", "LangGraph", "CNN & LSTM", "Transformers", "NLP", "Prompt engineering"],
  },
  {
    verb: "Analyse",
    title: "Data science & analytics",
    items: ["Time-series forecasting", "Statistics", "Hypothesis testing", "Feature engineering", "Predictive analytics", "Power BI", "SQL"],
  },
  {
    verb: "Ship",
    title: "Engineering & tools",
    items: ["Python", "JavaScript", "C/C++", "FastAPI", "Pandas", "Scikit-learn", "TensorFlow", "AWS", "Docker", "Git"],
  },
];

export const intents = [
  {
    label: "Trade with Yieldport",
    text: "Sourcing, supplying or partnering on import–export.",
    subject: "Yieldport enquiry",
    tone: "turmeric",
  },
  {
    label: "Work with VyuhanAI",
    text: "Strategy, data or AI work for your business.",
    subject: "VyuhanAI consulting enquiry",
    tone: "red",
  },
  {
    label: "Partner with Pi Pursuit",
    text: "Schools, educators and edtech collaborations.",
    subject: "Pi Pursuit partnership",
    tone: "cumin",
  },
];

export const links = {
  email: "shyamnitc@gmail.com",
  linkedin: "https://www.linkedin.com/in/shyamyadavb22/",
  github: "https://github.com/Shyamyadav1a",
  resume: "https://drive.google.com/file/d/1i1ARrrzXjt9zUAYne4xF9DDe6py_ECmT/view",
};

// "Now" section: what each venture is focused on this month. Update monthly.
export const nowUpdated = "December 2026";
export const now = [
  { venture: "yieldport", focus: "Building a verified supplier network", detail: "Onboarding suppliers and checking who is on each side before deals start." },
  { venture: "vyuhanai", focus: "AI and data strategy for clients", detail: "Finding where data and AI move the numbers, then designing the systems." },
  { venture: "pipursuit", focus: "Growth and go-to-market strategy", detail: "Deciding where we compete and how we reach ambitious students." },
];
