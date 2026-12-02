# SchemeSathi — Find the opportunities you deserve

SchemeSathi is a student-project prototype for exploring scholarships and government education schemes in India. Students can enter a profile, see a cautious comparison with sample listings, browse and save opportunities, and review details before visiting an official website.

> **Prototype with sample data. Always verify scholarship details and eligibility on the official portal.**

## Problem statement

Students may find it difficult to know where to begin when looking for education support. SchemeSathi demonstrates how a simple profile-based finder could organize opportunities and explain which eligibility details still need to be checked.

## Objectives

- Make a small set of scholarship and scheme listings easier to explore.
- Compare known listing criteria with a student's profile without treating unknown information as a match.
- Demonstrate browser-only persistence, accessible forms, search, filters and bookmarks.
- Keep the prototype understandable and usable without a build step or a backend.

## Technologies

- HTML5 and CSS3
- Vanilla JavaScript using regular scripts (no modules or frameworks)
- Browser `localStorage` for the profile, bookmarks, checklist and editable dataset
- No package installation, build tools, external APIs or backend

## Project structure

```text
SchemeSathi/
├── index.html               # Landing page
├── find.html                # Student profile and matching results
├── browse.html              # Search and combined filters
├── details.html             # Listing details and document checklist
├── saved.html               # Saved listings
├── admin.html               # Local demonstration dashboard
├── css/
│   └── style.css            # Shared responsive styles
├── js/
│   ├── app.js               # Shared navigation, cards and UI helpers
│   ├── data-store.js        # Validated localStorage access
│   ├── matcher.js           # Eligibility comparison logic
│   └── pages.js             # Page-specific behavior
└── data/
    └── scholarships.js      # Starter scholarship records
```

## Features

- Responsive landing page with featured listings and local dataset statistics.
- Student questionnaire for state, category, gender, course level, stream, income, percentage and disability status.
- Matching results grouped into **Eligible**, **Possibly eligible** and **Not matched**, with a reason for each criterion.
- Keyword search and state, provider, course, category and gender filters that work together.
- Saved listings and a per-listing required-documents checklist.
- Details pages with unknown fields clearly identified and safely opened official links.
- Demo admin interface to add, edit and delete records, reset the starter data, and import/export JSON.
- Browser-native validation and safe text rendering for user- and administrator-entered content.

## Run the application

Open `index.html` in a modern browser. If the browser restricts storage for local files, serve this folder as static files instead, for example with Python already installed:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. No dependencies need to be installed. The website can also be hosted on any static web host.

## How eligibility matching works

`js/matcher.js` compares state, category, gender, course level, stream, family income, academic percentage and disability requirement. Known mismatches place a listing under **Not matched**. Missing profile details or unknown listing criteria are shown as unknown and do not count as successful matches.

The nine real-world names in `data/scholarships.js` are **sample records**, not confirmed active applications. Their eligibility fields are unknown, amounts and deadlines say “Check official portal”, and `eligibilityVerified` is false. Matching therefore does not confirm that a student qualifies for a real opportunity. The sole record that can produce an **Eligible** result is clearly marked `DEMO ONLY`; it is fictional and cannot be applied for.

Some official links point to a provider's main portal rather than a specific scheme page. Follow that provider's current instructions and verify all current rules, documents, dates and amounts there. The application does not fetch or independently verify those details.

## How browser storage works

`js/data-store.js` keeps storage access in one place. The profile, saved listing IDs, checklist state and administrator-edited scholarship dataset are stored in the browser's `localStorage`. This data stays in the current browser and website origin; it is not shared across devices and is not sent to a server. Clearing browser storage removes it. Admin changes can be undone with **Reset defaults**.

## Admin demo PIN

The demonstration PIN is **1234**. This is only a classroom demonstration gate: it is present in the JavaScript source, uses browser session storage, and is **not real authentication or security**. Do not use this prototype to manage private data or real scholarship applications.

## Limitations

- Scholarship listings are samples, not a live feed. Details, eligibility, deadlines, awards and document lists may be incomplete or out of date.
- The matcher is an educational example, not an official decision or a guarantee of eligibility.
- There is no account system, backend, database, application submission or cross-device synchronization.
- Browser storage is device- and origin-specific and can be cleared by the user or browser.
- The demo PIN does not protect administrator actions or local data.

## Future scope

- Add a Python backend and a database such as SQLite, or use Firebase for hosted storage.
- Verify and maintain scholarship data through official sources.
- Add multilingual support for students across India.
- Add deadline reminders and a student account system with real authentication.
