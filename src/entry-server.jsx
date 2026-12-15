import { renderToString } from "react-dom/server";
import App from "./App";

// Used at build time only: renders the page to HTML so search engines and
// link previews see the full content before any JavaScript runs.
export function render() {
  return renderToString(<App />);
}
