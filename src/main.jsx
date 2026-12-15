import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@fontsource-variable/plus-jakarta-sans";
import "./styles/globals.css";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production HTML is prerendered at build time (scripts/prerender.js), so
// hydrate it; in dev the root is empty and we render from scratch.
if (container.hasChildNodes()) ReactDOM.hydrateRoot(container, app);
else ReactDOM.createRoot(container).render(app);

