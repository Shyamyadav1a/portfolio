import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../hooks/motion";

// Cycles through words with a slot-machine roll.
export default function Rotator({ words, interval = 2200 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words, interval]);

  return (
    <span className="rotator">
      <span className="sr-only">{words.join(", ")}</span>
      <span className="rotator-word" key={i} aria-hidden="true">
        {words[i]}
        <span className="rotator-dot">.</span>
      </span>
    </span>
  );
}
