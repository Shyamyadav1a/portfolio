# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## "Ask about Shyam" AI chat

The chat calls `api/ask.js`, a Vercel serverless function that sends the visitor's question to the Gemini API together with a profile built from `src/data/content.js`. The model is told to answer only from that profile.

1. Create a key at Google AI Studio.
2. In Vercel, go to Project → Settings → Environment Variables and add `GEMINI_API_KEY`. You can also set `GEMINI_MODEL` to pin a model. Without it, the function tries `gemini-3.8-flash` and then `gemini-flash-latest`.
3. Redeploy.

Without a key, or in local `npm run dev`, the chat still works. It falls back to quick answers from `src/data/localAnswer.js`.

## Analytics

The site ships Vercel Web Analytics and Speed Insights. Turn them on once in
Vercel: open the project, then the **Analytics** tab and the **Speed Insights**
tab, and click **Enable** on each. Data appears after the next deployment.

## Search and sharing

`index.html` holds the canonical URL, Open Graph and Twitter tags and
ProfilePage structured data. `public/og.png` is the 1200×630 share image,
and `public/robots.txt` and `public/sitemap.xml` point search engines at the
site. If the domain changes, update the URLs in all three files.
