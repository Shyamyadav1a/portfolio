import { useEffect, useRef, useState } from "react";
import { TbSparkles, TbX, TbSend2 } from "react-icons/tb";
import { localAnswer } from "../data/localAnswer";

const SUGGESTIONS = [
  "What is Yieldport?",
  "What AI projects has Shyam built?",
  "What does VyuhanAI do?",
  "How can I work with Shyam?",
];

export default function AskShyam() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([
    { role: "model", text: "Hi! I'm Shyam's AI assistant. Ask me about his ventures, projects or skills." },
  ]);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, busy]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("ask-shyam:open", onOpen);
    return () => window.removeEventListener("ask-shyam:open", onOpen);
  }, []);

  async function ask(text) {
    const question = text.trim();
    if (!question || busy) return;
    const history = msgs.slice(1);
    setMsgs((m) => [...m, { role: "user", text: question }]);
    setInput("");
    setBusy(true);
    let answer;
    let offline = false;
    try {
      const r = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history }),
      });
      const data = await r.json();
      if (!r.ok || !data.answer) throw new Error(data.error || "failed");
      answer = data.answer;
    } catch (err) {
      console.warn("Ask about Shyam: AI unavailable, using quick answers.", err?.message);
      answer = localAnswer(question);
      offline = true;
    }
    setMsgs((m) => [...m, { role: "model", text: answer, offline }]);
    setBusy(false);
  }

  return (
    <>
      <button
        type="button"
        className={`ask-fab${open ? " is-hidden" : ""}`}
        onClick={() => setOpen(true)}
        aria-label="Ask about Shyam"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <TbSparkles aria-hidden="true" />
        <span>Ask about Shyam</span>
      </button>

      {open && (
        <section className="ask-panel" role="dialog" aria-modal="false" aria-labelledby="ask-title">
          <header className="ask-head">
            <span className="ask-avatar" aria-hidden="true"><TbSparkles /></span>
            <div>
              <h2 id="ask-title">Ask about Shyam</h2>
              <p>AI answers from this site's content</p>
            </div>
            <button type="button" className="ask-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <TbX />
            </button>
          </header>

          <ol className="ask-list" ref={listRef} aria-live="polite">
            {msgs.map((m, i) => (
              <li key={i} className={`ask-msg ${m.role === "user" ? "is-user" : "is-bot"}`}>
                {m.text}
                {m.offline && <small>Quick answer from the site. The AI is offline right now.</small>}
              </li>
            ))}
            {busy && (
              <li className="ask-msg is-bot is-typing" aria-label="Thinking">
                <span /><span /><span />
              </li>
            )}
          </ol>

          {msgs.length <= 1 && (
            <div className="ask-suggest">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => ask(s)}>{s}</button>
              ))}
            </div>
          )}

          <form
            className="ask-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <label htmlFor="ask-input" className="sr-only">Your question</label>
            <input
              id="ask-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              maxLength={500}
              autoComplete="off"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
              <TbSend2 />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
