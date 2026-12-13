import { Fragment } from "react";

// Heading whose words rise in one after another when it scrolls into view.
// Relies on the [data-reveal] observer to add "is-visible".
export default function SplitHeading({ as = "h2", children, className = "" }) {
  const Tag = as;
  const words = String(children).split(" ");
  return (
    <Tag className={`split ${className}`} data-reveal aria-label={children}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-w" aria-hidden="true">
            <span style={{ "--w": i }}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
