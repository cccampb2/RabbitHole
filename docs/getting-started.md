# Getting started

This guide covers running RabbitNotation locally and checking your changes. Run all
commands from the project root: the folder containing `package.json`.

## Requirements

- Use the Node.js version recorded in [`.nvmrc`](../.nvmrc).
- Install npm, which is included with a standard Node.js installation.
- Use a modern browser to view the application.

Check your installed versions:

```bash
node --version
npm --version
```

If you already use nvm, run `nvm install` from the project root. It reads `.nvmrc`,
installs the recorded Node version if needed, and selects it for the current shell.

## Install dependencies

After cloning the repository and opening its root folder, run:

```bash
npm ci
```

This installs the dependency versions recorded in `package-lock.json`. It replaces
an existing `node_modules` folder and fails if `package.json` and the lockfile
disagree. It leaves both dependency files unchanged.

When intentionally adding or updating a dependency, use `npm install` and include
the resulting changes to `package.json` and `package-lock.json` in your pull request.

## Start development

```bash
npm run dev
```

This starts Vite's development server and opens the application in your browser.
The terminal prints the local URL. Keep the server running while developing;
saved changes update the page automatically. Press `Ctrl+C` in that terminal to
stop the server.

Use a second terminal for tests and other commands while the server runs.

## Explore the current app

To contribute another sorting algorithm after setup, follow
[Add a sorting lesson](adding-a-sorting-lesson.md). It walks through the files,
trace events, shared page components, tests, and publication flags.

- `/` shows the homepage, including the category cards and contribution links.
  "Start Exploring" links to its Explore section.
- `/algorithms` shows published catalog pages under `/algorithms/`, followed by
  an introduction and any available recommended lessons. Sorting currently appears
  as a topic card. Bubble Sort is currently published and appears as a lesson
  card with a Live trace badge and as a recommendation. Selection Sort's preview
  also appears as a lesson card with a Live trace badge.
- `/algorithms/sorting` shows the Sorting topic, with its lesson directory,
  before-and-after example, practical uses, and sidebar links. Its directory
  currently lists Bubble Sort and the Selection Sort preview. Unpublishing all nested lessons produces the
  directory's empty state.
- `/algorithms/sorting/bubble-sort` shows its heading, breadcrumbs, and a basic
  cell trace when published, or the 404 page when unpublished. Its header shows
  Beginner, O(n²) average and worst, and a purple Interactive trace badge.
  The initial example
  is `[4, 1, 3, 2]`; Previous, Next, and Reset select recorded snapshots. Play
  advances automatically with a 500ms scheduled delay at 1×, and Pause stops it.
  The Speed selector offers 0.5× (1000ms), 1× (500ms), and 2× (250ms). The
  Timeline slider jumps to a recorded step and pauses playback; it also supports
  keyboard arrow keys. Playback buttons pair Lucide icons with text labels. The
  cells highlight the active pair and show the operation's explanation. The
  overview, worked pass, Code, time/memory, and practice sections explain the algorithm.
  In Code, pseudocode is visible and View TypeScript implementation expands
  the actual source used for recording. Both blocks support keyboard focus and
  scrolling. Practice and lesson review are complete; bar mode is planned. Cell swaps use
  brief movement transitions that respect reduced-motion preferences.
  The reusable `ArrayInput` form accepts 1–12 whole-number values between -99
  and 99. Type comma-separated numbers, then click Load Numbers or press Enter
  to validate and prepare a new trace at step one, paused at 1× speed. Typing
  alone leaves the current recording unchanged. Invalid input shows a specific
  error and preserves the current trace; a successful load clears the error.
  Zero, negatives, and duplicates are supported. The form remains mounted when
  the trace resets, so keyboard focus stays in the input after Enter submission.
  The page uses `useArrayTrace(createBubbleSortTrace, [4, 1, 3, 2])` to share its
  input, validation, and recording workflow with future array lessons.
- An unknown path such as `/does-not-exist` shows the 404 page. "Go Home" returns
  to `/`; "Explore Topics" opens `/algorithms`.
- `/credits`, linked from the footer, credits the icon creators and provides
  source links, license links, adaptation notes, and a link to
  `/THIRD_PARTY_NOTICES.txt`. The notice file is served from `public/` during
  development and copied into the production build.

Search matches directory titles and descriptions, ignoring capitalization and
surrounding spaces. "All levels" includes topics and algorithms. A specific
difficulty shows only matching algorithm entries, since broad topics do not have
a difficulty. Search and difficulty apply together, and the result count and
empty-results message update as the controls change.

The catalog discovers matching `page.tsx` and `metadata.ts` files under
`src/pages/`. A page's folder supplies its URL; `published: true` enables its
generated route and directory listing. Most navbar links still point to planned
pages and show the 404 page. Bubble Sort has a working animated cell trace and
its metadata is `hasLiveTrace: true`. See
[Architecture](architecture.md#routing-and-static-hosting) for the registered
routes and static-hosting requirements.

Bubble Sort's
[`metadata.ts`](../src/pages/algorithms/sorting/bubble-sort/metadata.ts) currently
sets `published: true`; open its generated URL or directory card to review it.
Setting that flag to false removes its route, cards, and recommendation.
Keep unfinished pages unpublished before merging. See
[Contributing](../CONTRIBUTING.md#add-and-publish-a-page) for adding another page.

## Check your changes

Before submitting a pull request, run:

```bash
npm run check
```

This runs ESLint, the Prettier formatting check, Vitest, and the production build
in order. The build includes TypeScript checking. The sequence stops at the first
failure; read the reported error, address it, and rerun the command.

## Command reference

| Command                | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `npm run dev`          | Start the development server and open the application.              |
| `npm run lint`         | Check code against the ESLint rules.                                |
| `npm run typecheck`    | Check TypeScript for the application and tooling configuration.     |
| `npm run format`       | Rewrite supported files using the project's Prettier configuration. |
| `npm run format:check` | Check formatting without editing files.                             |
| `npm run test`         | Run the Vitest suite once and exit with a pass or failure status.   |
| `npm run test:watch`   | Keep Vitest running and rerun affected tests when files change.     |
| `npm run build`        | Check TypeScript and generate production assets in `dist/`.         |
| `npm run preview`      | Serve an existing production build locally for inspection.          |
| `npm run check`        | Run lint, formatting checks, tests, and the production build.       |

Run `npm run format` to fix formatting issues, then review its changes before
committing. Run `npm run check` afterward to verify the complete set of checks.

Watch mode is useful while developing; press `Ctrl+C` to stop it. React component
tests currently use jsdom, a browser-like test environment running in Node.

See [Testing](testing.md) for the test structure, shared setup, examples, and help
understanding failures.

For a focused run of the directory tests:

```bash
npm run test -- src/components/topics/TopicDirectory.test.tsx
```

`--` tells npm to forward the following argument to Vitest. The filename selects
the test file; `--` itself does not restrict which tests run. The current suite
has 85 tests across eighteen files. Passing those checks does not verify responsive
layout or scrolling; also use the
[manual browser checklist](testing.md#manual-browser-checklist) for UI changes.

To run the catalog builder's three function tests:

```bash
npm run test -- src/catalog/buildPageCatalog.test.ts
```

These verify the derived URL, metadata and component association, and errors for
missing metadata or page components. They use controlled input rather than the
real page files.

To run the six Bubble Sort tests:

```bash
npm run test -- src/algorithms/sorting/bubble-sort/bubbleSort.test.ts
```

Selection Sort also has six pure-function tests. Run them with:

```bash
npm run test -- src/algorithms/sorting/selection-sort/selectionSort.test.ts
```

They check sorting, empty and single-value arrays, an already-sorted input,
reverse-order input preservation, a separate returned array, and negative/zero/
duplicate values. Selection Sort also has five trace tests. Run them with:

```bash
npm run test -- src/algorithms/sorting/selection-sort/createSelectionSortTrace.test.ts
```

These check ordered comparisons and a nonadjacent swap, comparisons without swaps
on sorted input, empty/single-value recordings, and independent snapshots and
input. Its page is currently published for local preview and appears in both
algorithm directories. It has breadcrumbs, a heading, a shared Numbers form, and
a shared trace window starting with `[4, 1, 3, 2]`. The overview, worked search,
pseudocode, actual source view, complexity explanation, and practice are in place.
Its header shows Beginner, O(n²) comparisons, and Interactive trace. Both
publication and trace availability are enabled. Two page tests verify the actual
recording and form integration:

```bash
npm run test -- src/pages/algorithms/sorting/selection-sort/page.test.tsx
```

They check comparisons before a nonadjacent swap, preservation of values and
counter text on invalid input, and valid-load error clearing, playback/speed
reset, and input focus. Desktop/mobile lesson review is complete. Both sorting
lessons' practice boxes toggle from the full header row, including blank padding,
and support Enter and Space while keeping clicks inside the answer from closing it.

The Bubble Sort tests call its algorithm directly and check ordering, edge cases,
and its sorted-copy contract. Its trace recording is available through
[`createBubbleSortTrace`](../src/algorithms/sorting/bubble-sort/createBubbleSortTrace.ts), which
returns recorded array steps. The Bubble Sort page uses `useArrayTrace` to record
its initial example and accepted Numbers submissions, then passes each recording
to `TraceWindow`, which renders the
selected snapshot using `ArrayVisualizer`. The first Next click selects a
comparison snapshot, highlighting two cells while
the values initially stay the same; the following swap snapshot changes their
order. To run its five trace tests:

```bash
npm run test -- src/algorithms/sorting/bubble-sort/createBubbleSortTrace.test.ts
```

These check event order, comparison and swap indexes, stopping after a no-swap
pass, empty and single-value inputs, and independent snapshot arrays.

To run the four shared array trace hook tests:

```bash
npm run test -- src/hooks/useArrayTrace.test.ts
```

These verify initialization with a supplied generator, editing without recording
again, valid loads and repeated-load IDs, and invalid input followed by a valid
correction. They track generator calls without depending on Bubble Sort.

To run the seventeen playback hook tests:

```bash
npm run test -- src/playback/useTracePlayback.test.ts
```

These verify initial state, Next and Previous boundaries, Reset, and navigation
availability for empty and single-step traces, direct seeking, and clamping
out-of-range seek indexes, including empty traces. Nine timer cases also verify
scheduled advancement, stopping at completion, pause/resume, manual actions
canceling playback (including seeking), custom delays, delay changes during playback, and unmount
cleanup. `useTracePlayback(stepCount, delayMs)` accepts an optional delay in
milliseconds, defaulting to 500. The window's Speed selector supplies `500 / speed`.
`TraceWindow` now connects these
actions to visible buttons. The hook tests do not render those buttons; four
window integration tests separately cover its button workflow, counter, supplied
renderer, empty state, Play/Pause, and speed selection:

```bash
npm run test -- src/components/trace/TraceWindow.test.tsx
```

These tests use string steps to keep the window independent of sorting. Custom
input domains beyond the shared number-array form and additional renderers remain
future work. Both hook timing and the window's
Play/Pause and speed wiring are tested. Manually check Pause, Reset while playing,
manual stepping, timeline dragging and keyboard seeking, speed changes during playback,
and stopping at completion in
the browser; the DOM tests do not verify motion or responsive layout.

To run the two visualization regression tests:

```bash
npm run test -- src/components/visualizations
```

The directory filter selects both test files. They check stable item identities
when values repeat and the accessible list's current array order. Actual swap
motion and screen-reader output still need browser verification.

To inspect the production version locally, run `npm run build`, followed by
`npm run preview`. Open the URL printed by the preview server.

For deployment, the static host must serve `index.html` for application paths so
direct links and refreshes work with `BrowserRouter`. Local previews alone do not
establish that a production host has this fallback configured. See
[Routing and static hosting](architecture.md#routing-and-static-hosting).
