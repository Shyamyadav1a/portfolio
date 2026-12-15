// Runs after `vite build`: renders the app to HTML and puts it inside
// <div id="root"> in dist/index.html, so the page has real content
// before JavaScript loads. The browser then hydrates it.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { render } = await import(path.join(root, "dist-ssr/entry-server.js"));
const file = path.join(root, "dist/index.html");
const html = await readFile(file, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error("Could not find the root element in dist/index.html");
await writeFile(file, html.replace(marker, `<div id="root">${render()}</div>`));
await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log("Prerendered dist/index.html");
