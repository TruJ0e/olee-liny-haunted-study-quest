# Olee & Liny's Haunted Study Quest

> A **Kiroween 2026 Costume Contest** entry.

Olee & Liny's Haunted Study Quest is a local-first study and habit tracker for kids, wearing a
full spooky-cute Halloween costume where the spooky parts *are* the mechanics. Each day brings a
short checklist (Reading, Math, Homework, Practice, plus anything you add yourself), guided by
Olee the balloon and Liny the ball. Studying lights a jack-o'-lantern streak lantern — a missed
day only dims it, it never breaks. Finished tasks earn moonlight points that fill a moon-phase
ring for the week and unlock costume pieces for Olee and Liny, and a read-only parent view shows
progress at a glance.

The app does not request personal information or require an account. Study progress, costume selections, and custom task text are stored locally in the browser using localStorage. The app does not transmit this information to a server or use advertising, analytics, or tracking services. Custom task names are free-text fields, so children and grown-ups should avoid entering personal information.

**Live app:** <https://truj0e.github.io/olee-liny-haunted-study-quest/>
## Demo video

[![Olee & Liny: Haunted Study Quest — Kiroween 2026 Demo](assets/screenshots/shot-1-home-study-list.png)](https://youtu.be/lqECDFyBN2Q)

Watch the demo (under 3 minutes): https://youtu.be/lqECDFyBN2Q

![Costume unlock](assets/screenshots/shot-2-costume-unlock.png)
![Grown-ups view](assets/screenshots/shot-3-grown-ups.png)


## Run locally

No build step and no dependencies.

- **Quickest:** open `index.html` in any modern browser.
- **Static server (recommended):** from the repo root run any static server, for example
  - `python -m http.server 8000` then visit <http://localhost:8000>
  - `npx serve .`

The site is GitHub Pages-ready from the repo root.

## Project layout

- `index.html`, `styles.css`, `app.js` — the static app.
- `assets/` — image assets.
- `.kiro/steering/` — design-system and kid-safety steering docs.
- `.kiro/specs/` — one spec per feature, written before the code.
- `.kiro/hooks/` — agent hook definitions (format/lint on save, asset check).

## Status

The daily checklist, streak lantern, moonlight points and costume unlocks, and read-only parent
view are implemented. The foundation specs were written before Kiro was installed; the hook
migration, Kiro limitations, feature work, and verification evidence are recorded honestly in
[`KIRO-LOG.md`](KIRO-LOG.md).


## Technology

Vanilla HTML, CSS, and JavaScript. No build step, no dependencies, no backend. Progress is stored only in the browser's localStorage; the app makes no network requests and works offline as static files. Deployed with GitHub Pages.

## How Kiro was used

Each feature was specified first in Kiro's spec format under `.kiro/specs/` (requirements and design), with steering docs in `.kiro/steering/` and hook definitions in `.kiro/hooks/`. The features were then implemented from those specs. The full, honest build log — including what ran in Kiro, what did not, and why — is in [`KIRO-LOG.md`](KIRO-LOG.md). Nothing in this project claims more Kiro execution than that log evidences.

## License

[MIT](LICENSE) © 2026 TruJoe Digital LLC. Olee and Liny are original characters by Truman.
