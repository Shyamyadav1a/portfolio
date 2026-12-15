import { createElement, Fragment } from "react";

// A heading whose words rise out of a mask, one after another, when it
// scrolls into view. Screen readers get the plain sentence.
export default function SplitHeading({ as: Tag = "h2", text, className = "", ...rest }) {
  const words = text.split(" ");
  return createElement(
    Tag,
    { className: `split ${className}`, "data-split": "", ...rest },
    <span className="sr-only">{text}</span>,
    <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="split-w">
              <span style={{ "--w": i }}>{w}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
    </span>,
  );
}
