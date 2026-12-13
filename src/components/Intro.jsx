import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../hooks/motion";
import { LogoMark } from "./Navbar";

function shouldShowIntro() {
  if (typeof window === "undefined" || prefersReducedMotion()) return false;
  try {
    return !sessionStorage.getItem("introSeen");
  } catch {
    return true;
  }
}

// Hero animations wait (paused) until the curtain lifts.
const SHOW = shouldShowIntro();
if (SHOW) document.documentElement.classList.add("has-intro");

// A short curtain that opens the site, shown once per browser session.
export default function Intro() {
  const [state, setState] = useState(SHOW ? "show" : "done");

  useEffect(() => {
    if (state !== "show") return;
    try { sessionStorage.setItem("introSeen", "1"); } catch { /* ignore */ }
    const t1 = setTimeout(() => {
      setState("leave");
      document.documentElement.classList.remove("has-intro");
    }, 1300);
    const t2 = setTimeout(() => setState("done"), 2100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [state]);

  if (state === "done") return null;
  return (
    <div className={`intro${state === "leave" ? " is-leaving" : ""}`} aria-hidden="true">
      <div className="intro-inner">
        <LogoMark size={44} inverted />
        <span className="intro-name">
          <span>Shyam Yadav</span>
        </span>
        <span className="intro-bar" />
      </div>
    </div>
  );
}
