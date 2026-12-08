# RabbitNotation

RabbitNotation is an educational project being built to teach algorithms, data
structures, problem-solving patterns, and computer science fundamentals through
interactive visualizations.

The goal is to explain how these ideas work, when to use them, and how to reason
about their time and space complexity. The project also aims to give students
practical experience contributing features, tests, documentation, and improvements
to a real application.

Explanations should be approachable for students taking their first computer
science courses: introduce ideas through concrete examples and explain technical
terms when they become useful.

Contributing a sorting algorithm? Follow the
[sorting lesson guide](docs/adding-a-sorting-lesson.md) for the trace contract,
shared page components, testing, and automatic directory discovery.

## Project status

RabbitNotation is in early development. The repository currently includes:

- A React and TypeScript application with a shared layout, wordmark, and PNG favicon.
- React Router routes for the home page, the Algorithms directory, published
  catalog pages, and a not-found page with links back to working pages.
- A floating desktop navbar with category dropdowns and a mobile navigation panel.
- A responsive homepage with a hero illustration, category cards, learning steps,
  and a contribution panel.
- A shared footer with category navigation, a GitHub link, and a Credits link.
- A Credits page with icon creators, source and license links, adaptation notes,
  and a complete icon notice file included in production builds.
- A page catalog that discovers matching page and metadata files, derives URLs
  from their folders, and generates routes for published pages.
- An Algorithms directory built from published catalog pages, with text search,
  difficulty filtering, result counts, and an empty-results message.
- A published Sorting topic page with a filtered lesson directory, a
  before-and-after example, practical uses, and sidebar navigation.
- A tested Bubble Sort function that returns a sorted copy without changing its
  input and stops after a pass with no swaps.
- A tested Selection Sort function that returns a sorted copy, finds the smallest
  remaining value for each position, and skips swaps when it is already in place.
  It emits start, comparison, swap, and completion snapshots through an optional
  callback, with a collector returning the recorded steps. Its page reuses the
  shared number input and trace window, with an overview, worked search,
  pseudocode, actual source, complexity explanation, and practice. Two page tests
  verify the algorithm wiring, input validation, and playback reset. The final
  desktop/mobile review is complete, including practice-header click targets and
  native keyboard toggling on both lessons.
- Tested array trace recording through an optional algorithm callback and a
  collector for start, comparison, swap, and completion snapshots.
- A reusable playback hook for bounded Next, Previous, Reset, and Seek actions, plus
  initial Play/Pause with a configurable delay (500ms by default) and timer cleanup.
- A styled generic trace window connected to Bubble Sort's recorded values, with a
  step counter, labeled Lucide playback buttons, 0.5×, 1×, and 2× speeds, and a
  keyboard-accessible timeline slider that pauses when seeking.
- A reusable controlled array input with shared number limits, accessible help
  and errors, and Load Numbers submission by button or Enter. Bubble Sort loads
  a fresh trace and resets playback while preserving input focus.
- A shared `useArrayTrace` hook for editable input, validation errors, frame
  creation, and recording IDs. Each sorting lesson supplies its trace generator.
- Shared code-display components for pseudocode and expandable implementation
  text. Bubble Sort displays its actual TypeScript source using Vite's raw import.
- A reusable array cell visualizer with active-pair highlights and operation
  explanations, stable item identities, and initial swap movement transitions.
- Curated lesson recommendations that appear only when their pages are published,
  with the section and its sidebar link hidden when none are available.
- Shared topic-page components for breadcrumbs, headings, article sections, and
  a sticky desktop sidebar.
- A centered 404 page with a decorative SVG illustration and recovery links.
- Smooth anchor scrolling and animations that respect reduced-motion preferences.
- Shared dark-theme colors and typography using Tailwind CSS v4.
- ESLint, TypeScript checking, and Prettier formatting commands.
- Eighty-five tests across eighteen files covering routing, 404 recovery, Credits
  navigation and attribution links, desktop
  and mobile navigation, homepage links, directory filtering, card metadata,
  catalog construction and missing-file errors, Bubble Sort and Selection Sort behavior, trace
  event order and snapshot independence, manual playback boundaries, timed
  advancement, custom delays and delay changes, seeking boundaries and cancellation,
  pause/resume, timer cancellation, and trace
  window interactions, Play/Pause and speed selection, empty states, duplicate-item identities, and accessible
  array reading order, reusable input behavior, shared generator-driven recording,
  and validated trace replacement.
- A combined local quality-check command and development setup guide.
- GitHub Actions CI for pull requests and pushes to `main`.

Pages are discovered from matching `page.tsx` and `metadata.ts` files. Only pages
marked `published: true` appear in generated routes and directory listings.
Sorting is published and appears in the Algorithms directory. Bubble Sort has a
working algorithm function and a cell trace with manual stepping and Play/Pause
starting with `[4, 1, 3, 2]`. Its Numbers form accepts 1–12 whole-number values
between -99 and 99; Load Numbers validates them and prepares a fresh recording.
Its overview, worked pass, code view, time/memory explanation, and practice
exercise are in place. The header reads its difficulty, complexity, and optional
purple Interactive trace badge from the lesson metadata. Bar mode is planned.
Automatic playback and timer cleanup have dedicated hook tests. Contributors can
reuse these components for comparison-and-swap sorts through the
[sorting lesson guide](docs/adding-a-sorting-lesson.md); algorithms that shift or
write values need additional trace support.
Bubble Sort currently has `published: true` and `hasLiveTrace: true`, so it appears
in both directories and the Algorithms recommendations, with a Live trace card
badge. Keep unfinished content unpublished before merging. Most navbar
destinations are still planned pages and show the not-found page.

The Concepts, Data Structures, and Patterns directories, individual lessons,
additional algorithm implementations, trace validation, and automated
browser tests remain planned work. The additional main directories will reuse the
shared design, while individual lessons can use sections suited to their subject.
The live trace window and playback controls are shared; tree and graph renderers
will extend the current array lesson support.

## Tech stack

- **Application:** React, TypeScript, and React Router in declarative mode.
- **Build and styling:** Vite and Tailwind CSS v4.
- **Icons:** React Icons.
- **Testing:** Vitest, React Testing Library, user-event, jest-dom, and jsdom.
- **Code quality:** ESLint and Prettier.

The project's tested Node.js version is recorded in [`.nvmrc`](.nvmrc).

## Getting started

Follow the [getting-started guide](docs/getting-started.md) for environment
requirements, dependency installation, local development, testing, formatting, and
production previews.

Before submitting changes, follow the guide's
[quality-check instructions](docs/getting-started.md#check-your-changes).

## Project guides

- [Architecture](docs/architecture.md): current structure and planned boundaries.
- [Testing](docs/testing.md): test tools, conventions, and current coverage.
- [Contributing](CONTRIBUTING.md): coordination, pull requests, and review.
- [Icon licenses](docs/icon-licenses.md): icon inventory, attribution requirements,
  shipped notices, and how to maintain the Credits page.

Icon credits are available at `/credits`, linked from the footer. The complete
[third-party icon notices](public/THIRD_PARTY_NOTICES.txt) are copied unchanged
into the production build and linked from that page.
