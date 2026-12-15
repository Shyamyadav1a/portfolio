import { useState } from "react";
import { links, intents } from "../data/content";
import SplitHeading from "../components/SplitHeading";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div>
          <SplitHeading className="contact-title" text="Got a problem worth solving?" />
          <p className="contact-sub" data-reveal>
            A trade deal, a strategy question or a partnership in education.
            I reply to every serious message.
          </p>
          <div className="contact-actions" data-reveal>
            <a className="btn btn-ink" href={`mailto:${links.email}`}>Email me</a>
            <button type="button" className="btn btn-line" onClick={copy}>
              {copied ? "Email copied" : "Copy email address"}
            </button>
          </div>
          <p className="contact-email" data-reveal>{links.email}</p>
          <p className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</p>
          <ul className="contact-social" data-reveal>
            <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={links.resume} target="_blank" rel="noreferrer">Résumé</a></li>
          </ul>
        </div>

        <div className="board contact-board" data-reveal>
          <div className="board-head">
            <h3 className="board-title">Start with the right company</h3>
            <p className="board-sub">Each link opens an email with the subject filled in</p>
          </div>
          <ul className="intent-list">
            {intents.map((it) => (
              <li key={it.label}>
                <a className="intent" href={`mailto:${links.email}?subject=${encodeURIComponent(it.subject)}`}>
                  <i className={`dot dot-${it.tone}`} aria-hidden="true" />
                  <span className="intent-copy">
                    <span className="intent-label">{it.label}</span>
                    <span className="intent-text">{it.text}</span>
                  </span>
                  <span className="intent-cue" aria-hidden="true">Write</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
