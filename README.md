# Ömer Karaman — Developer Portfolio

A responsive React + Vite portfolio featuring a live product and selected repository-based projects. Project cards distinguish conceptual diagrams from actual screenshots and link to verifiable work rather than invented outcomes.

## Run locally

Requires Node.js 18+ and npm.

```sh
npm ci
npm run dev
npm run test
npm run lint
npm run build
npm run preview
```

## Structure

- `src/data.js`: case-study content, technology groups and experience timeline.
- `src/components/`: accessible mobile navigation, project filtering and case studies, background, skills, and contact UI.
- `src/contact.js`: pure form validation and the optional EmailJS client.
- `src/index.css`: mobile-first responsive design, focus indicators and reduced-motion support.

The contact form is optional and deliberately disabled when configuration is missing. Copy `.env.example` to `.env.local` and define the three browser-public EmailJS identifiers to restore this integration. Configure authorized origins, rate limits and spam protections in EmailJS before publishing. Never put server secrets into Vite environment variables. Without those identifiers, visitors see links to the existing GitHub profile and product, and no contact request is sent.

Case-study text describes the currently verifiable work; it does not claim customer outcomes or publish unfinished features. Update it after a project revision has actually been published and verified.

No analytics, tracking, external fonts or third-party media calls are added.

## Optional browser smoke test

With a local production preview running at `127.0.0.1:4361`, install Playwright for local testing (without changing project dependencies) and run the browser checks:

```sh
npm install --no-save --no-package-lock playwright
npx playwright install chromium
npm run preview -- --host 127.0.0.1 --port 4361
# In another terminal:
node tests/browser-smoke.cjs
```

The smoke test checks navigation, filtering, case study expansion, image rendering and layout at three viewport sizes. External requests are blocked. These tests do not send actual messages.
