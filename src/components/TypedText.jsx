import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../hooks/motion";

// Types each phrase, holds it, deletes it, then moves to the next.
export default function TypedText({ phrases }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  const still = prefersReducedMotion();

  useEffect(() => {
    if (still) return;
    const word = phrases[i];
    let t;
    if (!del && n < word.length) t = setTimeout(() => setN(n + 1), 70);
    else if (!del && n === word.length) t = setTimeout(() => setDel(true), 1800);
    else if (del && n > 0) t = setTimeout(() => setN(n - 1), 35);
    else t = setTimeout(() => { setDel(false); setI((i + 1) % phrases.length); }, 300);
    return () => clearTimeout(t);
  }, [n, del, i, phrases, still]);

  const text = still ? phrases[0] : phrases[i].slice(0, n);
  return (
    <span className="typed" aria-hidden="true">
      {text}
      <span className="caret" />
    </span>
  );
}
