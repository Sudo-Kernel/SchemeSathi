# SchemeSathi

SchemeSathi is a small static prototype for students exploring scholarships and government education schemes in India. It compares a locally stored student profile with a sample dataset, explains what is known or missing, and points students to official sources for verification.

> **Prototype with sample data. Always verify scholarship details and eligibility on the official portal.**

## Why this project exists

Finding education support can mean searching across different providers and scheme portals. SchemeSathi demonstrates one simple starting point: keep a student's search details together, compare them carefully with a set of listings, and make uncertainty visible instead of promising an award.

This is a college IDTL project, not an official scholarship service.

## What it includes

- An editorial-style opportunity map introducing the student journey.
- An optional **Discovery Swarm** visual simulation. Its agents are animated page markers only: they do not search the web, contact a database, read profile answers or make eligibility decisions.
- A three-step student profile with progress, back/continue controls and saved profile values.
- A synchronized annual-income slider and manual rupee entry. The slider covers ₹0–₹20,00,000; manual entry can exceed ₹20 lakh. “Not sure / prefer not to say” is stored as `null`, never as zero.
- Search and combined state, provider, course, category and gender filters.
- Explanatory match groups and a visual **known criteria alignment** indicator. It is not a probability or confirmed eligibility score.
- Scholarship details, an official-portal link and a locally saved document checklist.
- A local administrator demo for adding, editing, deleting, importing, exporting and resetting sample records.
- Responsive layouts, keyboard focus states and reduced-motion support.

## Screenshots

These are captures of the running application, not mockups:

| Page | Screenshot |
| --- | --- |
| Home | ![SchemeSathi homepage](docs/images/homepage.png) |
| Questionnaire | ![SchemeSathi questionnaire](docs/images/questionnaire.png) |
| Browse | ![SchemeSathi scholarship browser](docs/images/browse.png) |
| Matching results | ![SchemeSathi matching results](docs/images/matching-results.png) |
| Admin dashboard | ![SchemeSathi admin dashboard](docs/images/admin-dashboard.png) |

## Architecture

![SchemeSathi data flow: student profile, matcher, scholarship dataset, results and official portal](docs/images/schemesathi-architecture.svg)

The static pages share the same classic scripts: `data-store.js` owns browser persistence, `matcher.js` compares profile criteria, `app.js` provides shared UI and motion helpers, and `pages.js` wires the page interactions. The starter records are loaded from `data/scholarships.js`; the site does not fetch local JSON or call a backend.

## Eligibility matching

The matcher compares state, category, gender, course level, stream, annual family income, examination percentage and disability requirements. A known mismatch is shown as **Not matched**. Missing profile values and unknown record criteria stay marked unknown; they do not count as a successful match.

The nine real-world opportunity names in the starter dataset are examples, not verified or necessarily active listings. Their criteria are unknown, and unknown amounts and dates say “Check official portal”. The only record that can show **Eligible** is the explicitly fictional `DEMO ONLY` record. Never use these prototype results as an application decision.

## Run locally

The site is plain static HTML, CSS and JavaScript. No Python, Node.js, npm, build step or installation is required. Open `index.html` in a current desktop or mobile browser. If a browser blocks local-file storage, publish the folder on GitHub Pages or another static host; browser storage is then scoped to that site's origin.

## Demonstrate the application

1. On the homepage, open **Map my opportunities** and complete each profile step.
2. Try the income slider, enter an amount above ₹20 lakh, then choose “Not sure / prefer not to say” and check the saved profile behavior.
3. Review the matching explanations. The DEMO ONLY record is fictional; real sample records remain unverified.
4. Open **Opportunity index**, combine filters, save a listing, and return to **Saved routes**.
5. Open a listing, check a document and reload to see the checklist persist.
6. On **Data desk**, enter demo PIN `1234` to try local record management and JSON import/export. This PIN is visible in source code and is not security.
7. From the homepage, run **Discovery Swarm**. Stop or restart it; its HUD states that the motion is simulated.

## Repository map

```text
.
├── index.html
├── find.html
├── browse.html
├── details.html
├── saved.html
├── admin.html
├── css/style.css
├── data/scholarships.js
├── js/
│   ├── app.js
│   ├── data-store.js
│   ├── matcher.js
│   └── pages.js
└── docs/images/
    ├── schemesathi-architecture.svg
    ├── homepage.png
    ├── questionnaire.png
    ├── browse.png
    ├── matching-results.png
    └── admin-dashboard.png
```

## Current limitations

- Listings are hand-written sample data, not a maintained feed. Scheme rules, eligibility, amounts, deadlines and documents must be checked with the provider.
- Profile-based matching is educational guidance, not an official determination. “Known criteria alignment” only counts comparisons represented in the local record.
- Profile, saved items, checklists and admin changes live in this browser's `localStorage`; they are not synchronized or backed up.
- The admin PIN is a classroom demo gate, not authentication. There is no real application submission or account system.
- Discovery Swarm is a finite visual simulation. It does not use AI, perform a search or access profile information.

## Future scope

A verified data-maintenance process, multilingual content, deadline reminders, and an authenticated backend with a database could extend this prototype. Any real eligibility service would need current official data, privacy safeguards and careful validation.

## Credits

The opportunity-map illustration, architecture diagram, typography/layout system and Discovery Swarm simulation are original project assets implemented in SVG, CSS and vanilla JavaScript. Scholarship-provider names and the example portal URLs in the dataset refer to their respective organizations; SchemeSathi is not affiliated with or endorsed by them.
