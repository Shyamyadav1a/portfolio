// Offline answers used when the AI endpoint is unavailable (local dev, no API key, outages).
import { ventures, projects, skills, achievements, experience, links } from "./content";

const has = (q, words) => words.some((w) => q.includes(w));

export function localAnswer(raw) {
  const q = raw.toLowerCase();
  const v = ventures.find((x) => q.includes(x.name.toLowerCase()) || q.includes(x.id));
  if (v) return `Shyam is ${v.role === "Founder" ? "the founder" : "the " + v.role.toLowerCase()} of ${v.name}, a ${v.category.toLowerCase()} venture. ${v.summary}`;
  if (has(q, ["contact", "email", "hire", "reach", "talk", "call", "work with"]))
    return `The quickest way is email: ${links.email}. You can also find Shyam on LinkedIn.`;
  if (has(q, ["venture", "company", "companies", "startup", "found"]))
    return "Shyam founded Yieldport (import and export) and VyuhanAI (strategy and AI consulting), and co-founded Pi Pursuit (edtech), where he is Chief Strategist.";
  if (has(q, ["project", "built", "build", "portfolio", "github"]))
    return "Recent projects: " + projects.map((p) => p.title).join(", ") + ". Each one links to its code in the Work section.";
  if (has(q, ["rag", "genai", "llm", "chatbot"]))
    return `${projects[1].title}: ${projects[1].desc} ${projects[1].impact}`;
  if (has(q, ["forecast", "demand", "time series", "time-series"]))
    return `${projects[0].title}: ${projects[0].desc} ${projects[0].impact}`;
  if (has(q, ["skill", "stack", "tech", "tool", "python", "language"]))
    return skills.map((s) => `${s.title}: ${s.items.slice(0, 5).join(", ")}`).join(". ") + ".";
  if (has(q, ["certif", "award", "jee", "achievement"]))
    return achievements.map((a) => a.title).join(", ") + ".";
  if (has(q, ["nit", "calicut", "study", "education", "college", "intern", "research"]))
    return `Shyam trained as an engineer at NIT Calicut. ${experience[3].title}: ${experience[3].text}`;
  return `I can answer questions about Shyam's ventures, projects, skills and background. For anything else, email ${links.email}.`;
}
