import {
  SiPython, SiJavascript, SiCplusplus, SiFastapi, SiPandas, SiScikitlearn, SiTensorflow,
  SiAmazonwebservices, SiDocker, SiGit, SiLangchain, SiHuggingface, SiGooglegemini,
} from "react-icons/si";
import {
  TbChess, TbSpeakerphone, TbRoute, TbHeartHandshake, TbSettingsAutomation, TbUsersGroup,
  TbBrain, TbDatabaseSearch, TbRobot, TbHierarchy3, TbNetwork, TbMessageLanguage, TbPrompt,
  TbChartLine, TbMathFunction, TbFlask, TbTools, TbChartDots, TbChartHistogram, TbSql,
} from "react-icons/tb";

// Real logos use the brand's own colour; concepts without a logo use ink.
export const TECH = {
  "Business strategy": { Icon: TbChess },
  "Go-to-market": { Icon: TbSpeakerphone },
  "Product roadmaps": { Icon: TbRoute },
  Partnerships: { Icon: TbHeartHandshake },
  Operations: { Icon: TbSettingsAutomation },
  "Team building": { Icon: TbUsersGroup },

  "GenAI & LLMs": { Icon: TbBrain },
  "RAG pipelines": { Icon: TbDatabaseSearch },
  "AI agents": { Icon: TbRobot },
  LangChain: { Icon: SiLangchain, color: "#1C3C3C", logo: true },
  LangGraph: { Icon: TbHierarchy3 },
  "CNN & LSTM": { Icon: TbNetwork },
  Transformers: { Icon: SiHuggingface, color: "#E8A600", logo: true },
  NLP: { Icon: TbMessageLanguage },
  "Prompt engineering": { Icon: TbPrompt },

  "Time-series forecasting": { Icon: TbChartLine },
  Statistics: { Icon: TbMathFunction },
  "Hypothesis testing": { Icon: TbFlask },
  "Feature engineering": { Icon: TbTools },
  "Predictive analytics": { Icon: TbChartDots },
  "Power BI": { Icon: TbChartHistogram, color: "#C99A00", logo: true },
  SQL: { Icon: TbSql, color: "#00618A", logo: true },

  Python: { Icon: SiPython, color: "#3776AB", logo: true },
  JavaScript: { Icon: SiJavascript, color: "#C9A800", logo: true },
  "C/C++": { Icon: SiCplusplus, color: "#00599C", logo: true },
  FastAPI: { Icon: SiFastapi, color: "#009688", logo: true },
  Pandas: { Icon: SiPandas, color: "#150458", logo: true },
  "Scikit-learn": { Icon: SiScikitlearn, color: "#F7931E", logo: true },
  TensorFlow: { Icon: SiTensorflow, color: "#FF6F00", logo: true },
  AWS: { Icon: SiAmazonwebservices, color: "#232F3E", logo: true },
  Docker: { Icon: SiDocker, color: "#2496ED", logo: true },
  Git: { Icon: SiGit, color: "#F05032", logo: true },

  // names used in project tags
  "Gemini API": { Icon: SiGooglegemini, color: "#8E75B2", logo: true },
  "Time Series": { Icon: TbChartLine },
  "Vector Search": { Icon: TbDatabaseSearch },
  CNN: { Icon: TbNetwork },
  "Transfer Learning": { Icon: TbBrain },
  "Explainable AI": { Icon: TbFlask },
  ML: { Icon: TbBrain },
};

// The logo belt: tools only, in the order a recruiter scans for them.
export const BELT = [
  "Python", "TensorFlow", "Scikit-learn", "Pandas", "LangChain", "Transformers", "Gemini API",
  "FastAPI", "SQL", "Power BI", "AWS", "Docker", "Git", "JavaScript", "C/C++",
];

export const BELT_LABEL = { Transformers: "Hugging Face", "Gemini API": "Gemini", "C/C++": "C++" };
