import { links, intents } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="block contact" data-tone="turmeric" data-label="Contact" data-note="I reply to every serious message" data-nav="contact">
      <div>
        <h2 className="contact-title" data-reveal>Got a problem worth solving?</h2>
        <p className="contact-sub" data-reveal>
          A trade deal, a strategy question or a partnership in education.
          I reply to every serious message.
        </p>
        <a className="contact-email" href={`mailto:${links.email}`} data-reveal>
          {links.email}
        </a>

        <ul className="intents">
          {intents.map((it) => (
            <li key={it.label}>
              <a className="intent" href={`mailto:${links.email}?subject=${encodeURIComponent(it.subject)}`}>
                <span className="intent-label">{it.label}</span>
                <span className="intent-text">{it.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
