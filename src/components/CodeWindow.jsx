import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../hooks/motion";

// The code is a list of lines; each line is a list of [text, kind] tokens.
const CODE = [
  [["# Yieldport: forecast demand before harvest", "c"]],
  [["import ", "k"], ["pandas ", "t"], ["as ", "k"], ["pd", "t"]],
  [["from ", "k"], ["xgboost ", "t"], ["import ", "k"], ["XGBRegressor", "f"]],
  [],
  [["orders ", "t"], ["= ", "o"], ["pd", "t"], [".read_csv", "f"], ["(", "o"], ['"open_demand.csv"', "s"], [")", "o"]],
  [["X", "t"], [", ", "o"], ["y ", "t"], ["= ", "o"], ["features", "f"], ["(orders), orders[", "o"], ['"qty"', "s"], ["]", "o"]],
  [],
  [["model ", "t"], ["= ", "o"], ["XGBRegressor", "f"], ["(n_estimators", "o"], ["=", "o"], ["400", "n"], [")", "o"]],
  [["model", "t"], [".fit", "f"], ["(X, y)", "o"]],
  [],
  [["forecast ", "t"], ["= ", "o"], ["model", "t"], [".predict", "f"], ["(", "o"], ["next_season", "f"], ["(X))", "o"]],
  [["print", "f"], ["(", "o"], ['"Forecast ready"', "s"], [")", "o"]],
];

const TOTAL = CODE.reduce((s, l) => s + l.reduce((a, [t]) => a + t.length, 0) + 1, 0);

function buildLines(count) {
  let left = count;
  let cursorLine = CODE.length - 1;
  const lines = [];
  for (let li = 0; li < CODE.length; li++) {
    const line = CODE[li];
    const parts = [];
    const len = line.reduce((a, [t]) => a + t.length, 0);
    if (left >= 0 && left <= len && cursorLine === CODE.length - 1 && count < TOTAL) cursorLine = li;
    for (const [text, kind] of line) {
      if (left <= 0) break;
      parts.push({ text: text.slice(0, left), kind });
      left -= text.length;
    }
    left -= 1;
    lines.push({ li, parts });
  }
  return { lines, cursorLine };
}

export default function CodeWindow() {
  const still = prefersReducedMotion();
  const [count, setCount] = useState(still ? TOTAL : 0);
  const wrap = useRef(null);

  useEffect(() => {
    if (still) return;
    if (count >= TOTAL) {
      const t = setTimeout(() => setCount(0), 5000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCount((c) => c + 2), 28);
    return () => clearTimeout(t);
  }, [count, still]);

  // tilt towards the pointer
  useEffect(() => {
    if (still || !window.matchMedia("(hover: hover)").matches) return;
    const el = wrap.current.parentElement;
    const onMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      el.style.setProperty("--rx", `${8 - y * 10}deg`);
      el.style.setProperty("--ry", `${-16 + x * 14}deg`);
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [still]);

  const { lines, cursorLine } = buildLines(count);
  const done = count >= TOTAL;

  return (
    <div className="code-stage" ref={wrap} aria-hidden="true">
      <div className="code-window">
        <div className="code-bar">
          <span className="cb-dot d1" /><span className="cb-dot d2" /><span className="cb-dot d3" />
          <span className="code-file">forecast.py</span>
        </div>
        <pre className="code-body">
          {lines.map(({ li, parts }) => (
            <div key={li} className="code-line">
              <span className="ln">{li + 1}</span>
              <span>
                {parts.map((p, k) => <span key={k} className={`tk-${p.kind}`}>{p.text}</span>)}
                {li === cursorLine && <span className="caret" />}
              </span>
            </div>
          ))}
        </pre>
      </div>
      <div className={`code-term${done ? " is-done" : ""}`}>
        <span className="tk-c">$ python forecast.py</span>
        <span>{done ? "Forecast ready" : "Training model…"}</span>
      </div>
    </div>
  );
}
