# SkillForge — Career Intelligence

[![Deploy to GitHub Pages](https://github.com/Pallab-Chakraborty/JobSkillAnalysis/actions/workflows/deploy.yml/badge.svg)](https://github.com/Pallab-Chakraborty/JobSkillAnalysis/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Upload a resume, pick a target role, and get an honest, AI-generated skill-gap analysis: a readiness score, the exact reasons you'd be rejected today, a week-by-week learning roadmap, production-grade portfolio project briefs, salary benchmarks, and interview prep — all in one report.

**Live demo:** `https://<pallab-chakraborty>.github.io/JobSkillAnalysis/`

## How it works

SkillForge is a static site — no backend, no build step. It runs entirely in the visitor's browser:

1. The visitor uploads a resume (PDF/DOCX/TXT, parsed locally with `pdf.js` and `mammoth.js`) or pastes text.
2. The app builds a detailed prompt and calls the Anthropic API directly from the browser.
3. Claude returns structured JSON, which the app renders into the score ring, radar chart, roadmap, project briefs, and the rest of the report.

Because GitHub Pages only serves static files, there's no server to hold a secret API key. **Each visitor pastes their own Anthropic API key** the first time they use the app (click "🔑 Add API key" in the header). The key is saved only in that browser's `localStorage` and sent straight from their browser to `api.anthropic.com` — it never touches any server of ours. This is clearly explained in the app's key modal, along with a reminder not to do this on a shared/public device.

If you'd rather your visitors not need their own key at all, see [Optional: remove the "bring your own key" step](#optional-remove-the-bring-your-own-key-step) below.

## Project structure

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml   CI: auto-deploys to GitHub Pages on every push to main
├── index.html          Page structure and markup
├── css/
│   └── styles.css      All styling (theming via CSS variables, light/dark mode)
├── js/
│   ├── config.js        API key storage + the "add API key" modal
│   ├── samples.js        Sample résumé text used by the "try a sample" pills
│   ├── ui.js              Theme toggle, ticker, wizard navigation, loading-state animation
│   ├── upload.js          Drag-and-drop + PDF/DOCX/TXT text extraction
│   ├── charts.js          Canvas-drawn skill radar + salary bars
│   ├── render.js          Renders the analysis JSON into the results UI
│   └── api.js             Builds the prompt and calls the Anthropic API
├── package.json         Project metadata + local dev script (no build step)
├── LICENSE              MIT
└── README.md
```

## Running locally

No build tools required — it's plain HTML/CSS/JS. Either:

```bash
npm start
# serves the site at http://localhost:8000
```

or, without npm:

```bash
python3 -m http.server 8000
```

## Deploying to GitHub Pages

This repo ships with a GitHub Actions workflow (`.github/workflows/deploy.yml`) that deploys automatically.

1. Push these files to your repo (replacing the old single-file `index.html`).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **"GitHub Actions"**.
4. Push to `main` (or run the workflow manually from the **Actions** tab). The action builds and publishes the site — no manual branch/folder wrangling needed.
5. GitHub will publish to `https://<username>.github.io/<repo-name>/` within a minute or two — the badge at the top of this README tracks deploy status.
6. Open the live URL, click **🔑 Add API key**, paste an Anthropic API key from [console.anthropic.com](https://console.anthropic.com/settings/keys), and try the "Analyze My Career Gap" flow with one of the sample résumés.

(If you'd rather deploy the old way — Settings → Pages → "Deploy from a branch" — that still works too; you can just ignore or delete the workflow file.)

## Getting an Anthropic API key

1. Go to [console.anthropic.com](https://console.anthropic.com) and sign in or create an account.
2. Add billing (the API is pay-as-you-go; a handful of analyses costs a fraction of a cent to a few cents each on Claude Sonnet).
3. Go to **Settings → API Keys → Create Key**.
4. Paste the key (starts with `sk-ant-...`) into SkillForge's key modal.

## Optional: remove the "bring your own key" step

If you'd prefer visitors never have to touch an API key, you'll need a small server component to hold the key securely (GitHub Pages alone can't do this, since anything shipped to a static site is visible to visitors). A common, still-simple option:

1. Deploy a one-file serverless function (e.g. a Cloudflare Worker or a Vercel/Netlify function) that accepts the resume + role, holds your Anthropic API key as a server-side secret, and forwards the request to `api.anthropic.com`.
2. In `js/api.js`, point the `fetch` call at your function's URL instead of `api.anthropic.com`, and drop the `x-api-key` header (the worker adds it server-side).
3. Remove or repurpose the key modal in `js/config.js` and `index.html` since it's no longer needed.

This keeps the front end on GitHub Pages and adds just one small serverless endpoint for the API key.

## Customizing

- **Colors/theme:** edit the CSS variables at the top of `css/styles.css` (`:root` for dark mode, `[data-theme="light"]` for light mode).
- **Roles offered:** edit the `.role-card` list in `index.html` and the `SAMPLES` object in `js/samples.js`.
- **Analysis prompt:** edit the prompt template in `js/api.js` to change what Claude is asked to return.
- **Model:** the model ID is set in `js/api.js` (`model: 'claude-sonnet-5'`); swap in another Claude model ID if you prefer.

## Tech notes

- Fonts: Bricolage Grotesque (display) + JetBrains Mono (data/labels), loaded from Google Fonts.
- PDF parsing: [pdf.js](https://mozilla.github.io/pdf.js/) (CDN).
- DOCX parsing: [mammoth.js](https://github.com/mwilliamson/mammoth.js) (CDN).
- No frameworks, no build step — vanilla JS throughout.
