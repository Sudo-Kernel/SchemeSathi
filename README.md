# SchemeSathi

An explainable scholarship finder for students in India.

[Open the live demo](https://sudo-kernel.github.io/SchemeSathi/)

Scholarship details sit across NSP, SSP, AICTE and private portals, and the eligibility rules can be dense. SchemeSathi puts a student profile beside scholarship criteria, explains each result and links to the official source.

## Desktop screenshots

| Homepage · 1440 × 1000 | Opportunity index · 1440 × 1000 |
| --- | --- |
| ![SchemeSathi desktop homepage](docs/images/homepage-desktop.png) | ![SchemeSathi desktop opportunity index](docs/images/browse-desktop.png) |

## Mobile screenshots

**Homepage · 390 × 1000**

![SchemeSathi mobile homepage](docs/images/homepage-mobile.png)

**Opportunity index · 390 × 844**

![SchemeSathi mobile opportunity index](docs/images/browse-mobile.png)

## Try it

1. Open **Find opportunities** and choose Priya, Arjun or Meera to load a sample student profile.
2. Read the match explanations, then explore the constellation above the results. Select a scheme to open its details.
3. Switch to Night Atlas with the theme button, or change the interface language to English, ಕನ್ನಡ or हिंदी.
4. Press **Ctrl+K** (or **⌘K** on Mac) to search schemes and open common actions.

## How matching works

| Result | Meaning | Example |
| --- | --- | --- |
| Strong match | Verified criteria have no known conflicts with the profile. | Priya fits the modeled gender, course and income rules for AICTE Pragati. |
| Partial match | Some information is missing, or the listing is unverified. | A missing percentage leaves a percentage rule unknown. |
| Not a match | A known criterion conflicts with the profile. | Income is above a scheme's stated limit. |

Unknown criteria never count as a pass. Failed checks explain the specific gap between the profile and the rule.

## Features

- Three-step profile with one-click Priya, Arjun and Meera examples.
- Explainable criteria checks with missing information kept separate from failures.
- Interactive scholarship constellation, grouped results and optional atlas assembly animation.
- Search, filters and saved scholarships.
- Scheme details, readiness checklist and print view.
- Night Atlas dark theme and English, Kannada and Hindi interface.
- Keyboard command palette, focus states and reduced-motion support.
- Browser storage keeps the profile, saved schemes and checklist on this device.

## Built with

Vanilla HTML, CSS and JavaScript, SVG, no frameworks or build step, hosted on GitHub Pages.

## Project structure

```text
.
├── index.html                 # Homepage and constellation preview
├── find.html                  # Student profile and match results
├── browse.html                # Searchable scholarship index
├── details.html               # Scheme criteria and application readiness
├── saved.html                 # Saved scholarships
├── admin.html                 # Local data desk
├── css/style.css              # Themes, layout and responsive styles
├── data/scholarships.js       # Starter scholarship records
├── js/app.js                  # Shared navigation, theme and commands
├── js/data-store.js           # Browser storage and record handling
├── js/matcher.js              # Eligibility checks and result ordering
├── js/pages.js                # Page rendering and interactions
├── js/constellation.js        # Results constellation
├── js/i18n.js                 # English, Kannada and Hindi strings
└── docs/images/
    ├── homepage-desktop.png   # Desktop homepage capture
    ├── browse-desktop.png     # Desktop opportunity-index capture
    ├── homepage-mobile.png    # Mobile homepage capture
    ├── browse-mobile.png      # Mobile opportunity-index capture
    └── schemesathi-architecture.svg # Data-flow diagram
```

## Data

The dataset links to official scheme notices and portals; verified records model the criteria supplied for this demo. Rules, amounts and deadlines can change each year, so confirm current details on the official portal before applying. SchemeSathi is a college IDTL project and is not affiliated with any provider.

## Roadmap

- Build a verified data update pipeline.
- Add deadline reminders.
- Cover more states and languages.
- Add a backend with student accounts.

## Team

Built by the Sudo-Kernel team for IDTL, [college name], 2026.
