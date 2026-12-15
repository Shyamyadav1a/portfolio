import { TECH } from "../data/techIcons";

export function TechIcon({ name, className = "" }) {
  const t = TECH[name];
  if (!t) return null;
  const Glyph = t.Icon;
  return <Glyph className={`ti ${className}`} style={t.color ? { color: t.color } : undefined} aria-hidden="true" />;
}
