# Architecture

RabbitNotation is a frontend application built with React, TypeScript, and Vite.
The current foundation includes routing, a responsive homepage, a searchable
Algorithms directory, automatic page discovery, shared topic-page components,
navigation, a footer, a Credits page with bundled icon notices, and a 404 recovery
page. Sorting is a published topic page. Bubble Sort has a tested algorithm,
snapshot recording, lesson content, and animated cells with manual and automatic
playback. A shared hook supplies playback navigation to a generic trace window.
The other main directories, additional lessons and algorithms, and additional
visualizers remain planned work.

This document separates the current implementation from the intended direction.
Update it as those boundaries become real code.

For a practical walkthrough using the existing components, see
[Add a sorting lesson](adding-a-sorting-lesson.md). The current array adapter
supports comparison and swap events on a fixed-length array. Sorting algorithms
that shift or write values need additional trace and rendering support; the
existing event model does not describe those operations.

## Current startup flow

```text
index.html -> src/main.tsx -> src/App.tsx
                   |
                   +-----> src/index.css
```

- [`index.html`](../index.html) provides the document, page metadata, favicon
  reference, and the `root` element where React mounts.
- [`src/main.tsx`](../src/main.tsx) imports global CSS, creates the React root, and
  renders `App` inside `StrictMode` and React Router's `BrowserRouter`.
- [`src/App.tsx`](../src/App.tsx) composes the shared header, main content region
  with explicit root routes and generated published-page routes, and shared
  footer. Pages own their content containers.
- [`src/catalog/pageCatalog.ts`](../src/catalog/pageCatalog.ts) discovers page and
  metadata files, builds their catalog, and exports the published subset used by
  routes and the Algorithms directory.
- `public/` contains static assets, including the rabbit favicon used by the HTML
  document and the maintained `THIRD_PARTY_NOTICES.txt` file. Vite copies these
  assets unchanged into production builds.

The application is currently frontend-only. Vite produces static assets in
`dist/` for deployment.

## Current components and pages

| File                                                                                                                | Responsibility                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [`components/layout/Container.tsx`](../src/components/layout/Container.tsx)                                         | Centers content within a maximum width of 1160px and provides responsive horizontal padding.                                               |
| [`components/layout/SiteHeader.tsx`](../src/components/layout/SiteHeader.tsx)                                       | Owns the navigation data, desktop dropdowns, mobile panel, event handling, and GitHub contribution links.                                  |
| [`components/layout/SiteFooter.tsx`](../src/components/layout/SiteFooter.tsx)                                       | Renders the shared wordmark, category navigation, GitHub link, open-source note, and copyright.                                            |
| [`components/ui/Wordmark.tsx`](../src/components/ui/Wordmark.tsx)                                                   | Renders the shared RabbitNotation wordmark.                                                                                                |
| [`components/home/SectionHeading.tsx`](../src/components/home/SectionHeading.tsx)                                   | Renders the shared section heading, eyebrow, and description from props.                                                                   |
| [`components/home/HomeHero.tsx`](../src/components/home/HomeHero.tsx)                                               | Composes the responsive headline, description, action links, note, and illustration.                                                       |
| [`components/home/HeroIllustration.tsx`](../src/components/home/HeroIllustration.tsx)                               | Renders the decorative rings, orbit outlines, center badge, labels, and reduced-motion-aware pulse.                                        |
| [`components/home/ExploreSection.tsx`](../src/components/home/ExploreSection.tsx)                                   | Owns the category card data, section heading, and responsive grid.                                                                         |
| [`components/home/CategoryCard.tsx`](../src/components/home/CategoryCard.tsx)                                       | Renders a category link using its text, icon, destination, and accent-color props.                                                         |
| [`components/home/LearningLoop.tsx`](../src/components/home/LearningLoop.tsx)                                       | Owns the learning-step data and responsive grid within a full-width section background.                                                    |
| [`components/home/LearningStep.tsx`](../src/components/home/LearningStep.tsx)                                       | Renders one numbered learning step using its icon, title, and description props.                                                           |
| [`components/home/ContributionSection.tsx`](../src/components/home/ContributionSection.tsx)                         | Composes the contribution artwork, heading, description, and GitHub link.                                                                  |
| [`pages/HomePage.tsx`](../src/pages/HomePage.tsx)                                                                   | Composes the hero, category cards, learning loop, and contribution section, with page-specific top spacing.                                |
| [`pages/Algorithms.tsx`](../src/pages/Algorithms.tsx)                                                               | Selects published algorithm-area pages, composes the directory and introduction, and filters curated recommendations and sidebar entries.  |
| [`pages/algorithms/sorting/page.tsx`](../src/pages/algorithms/sorting/page.tsx)                                     | Composes the published Sorting topic, filters its lesson directory, and supplies the overview, example, practical uses, and sidebar links. |
| [`pages/algorithms/sorting/metadata.ts`](../src/pages/algorithms/sorting/metadata.ts)                               | Publishes Sorting as a topic with a title and description, without algorithm-specific metadata.                                            |
| [`pages/algorithms/sorting/bubble-sort/page.tsx`](../src/pages/algorithms/sorting/bubble-sort/page.tsx)             | Composes the Bubble Sort lesson, shared input and trace, worked pass, reusable code example, time/memory explanation, and sidebar.         |
| [`pages/algorithms/sorting/bubble-sort/metadata.ts`](../src/pages/algorithms/sorting/bubble-sort/metadata.ts)       | Supplies Bubble Sort's title, description, publication status, kind, difficulty, complexity, and trace flag.                               |
| [`pages/algorithms/sorting/selection-sort/page.tsx`](../src/pages/algorithms/sorting/selection-sort/page.tsx)       | Composes Selection Sort using shared input, trace, sidebar, code view, worked search, complexity, practice, and header metadata.           |
| [`pages/algorithms/sorting/selection-sort/metadata.ts`](../src/pages/algorithms/sorting/selection-sort/metadata.ts) | Describes the Selection Sort lesson and enables its publication and trace availability.                                                    |
| [`pages/NotFoundPage.tsx`](../src/pages/NotFoundPage.tsx)                                                           | Displays the centered 404 message, illustration, and links to the home page and Algorithms directory.                                      |
| [`components/not-found/NotFoundIllustration.tsx`](../src/components/not-found/NotFoundIllustration.tsx)             | Draws the decorative branching paths and missing destination using SVG.                                                                    |

[`pages/CreditsPage.tsx`](../src/pages/CreditsPage.tsx) credits the four imported
icon sets, Feather's original artwork, and the React Icons component library.
It reuses `TopicLayout`, `Breadcrumbs`, and `TopicHeader`, with responsive credit
cards and a link to the complete public icon notices. Its `/credits` route is
declared explicitly in `App`; it is an informational page, so it is not added to
the learning-page catalog or lesson directories. The footer links to it beside
the open-source note. On mount the Credits page scrolls to the top, so opening
it from a footer does not retain the previous page's scrolled position.

`App` supplies the shared header, main region, and footer. Page components own
their top spacing and use `Container` where content needs the shared width and
gutters. The home page groups the hero and category section in one container.
`LearningLoop` and `ContributionSection` sit outside that container and each
provide their own inner container. This lets the learning loop's background and
borders span the viewport while its content stays aligned with the other
sections. The Algorithms page uses `TopicLayout` for its container and top
spacing. The not-found page supplies its own centered composition and container.
`SiteFooter` owns its container outside the main region. The hero handles its
internal layout without adding another page offset.

The homepage layouts and footer switch to their desktop arrangements at 801px.
The header separately uses Tailwind's default `md` breakpoint at 768px.

## Topic-page composition

The Algorithms page demonstrates the shared directory design intended for the
future Concepts, Data Structures, and Patterns main pages:

```text
TopicLayout
  Breadcrumbs
  TopicHeader
  TopicDirectory
  TopicBody
    article
      TopicSection
      TopicSection with custom children
    OnThisPage
```

| Component or type                                                 | Responsibility and inputs                                                                                                                                         |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`TopicLayout`](../src/components/topics/TopicLayout.tsx)         | Wraps `children` in the shared container and supplies topic-page top and bottom spacing.                                                                          |
| [`Breadcrumbs`](../src/components/topics/Breadcrumbs.tsx)         | Accepts an `items` array of labels and optional `to` destinations. Linked parents use React Router; the current page is plain text with `aria-current="page"`.    |
| [`TopicHeader`](../src/components/topics/TopicHeader.tsx)         | Renders one `h1` from `title`, a `description`, an optional `eyebrow` with a purple dot, and optional `metadata` items with labels, icons, and a highlight flag.  |
| [`TopicDirectory`](../src/components/topics/TopicDirectory.tsx)   | Accepts `heading`, `description`, `items`, and an optional section `eyebrow`; owns search, difficulty selection, result counts, empty results, and the card grid. |
| [`DirectoryCard`](../src/components/topics/DirectoryCard.tsx)     | Renders a whole-card link from a `DirectoryItem`, including the metadata appropriate to its kind.                                                                 |
| [`directoryTypes.ts`](../src/components/topics/directoryTypes.ts) | Defines `Difficulty` and the shared `DirectoryItem` union used by the page, directory, and cards.                                                                 |
| [`TopicBody`](../src/components/topics/TopicBody.tsx)             | Places its `children` inside an article and renders a `sidebar` prop alongside it on desktop.                                                                     |
| [`TopicSection`](../src/components/topics/TopicSection.tsx)       | Renders a section with `id` and `title`, optional `eyebrow` and `description`, and optional `children` for lists, tables, diagrams, or other content.             |
| [`OnThisPage`](../src/components/topics/OnThisPage.tsx)           | Renders section anchors from an array of IDs and labels, plus the community note; hides on mobile and sticks within the article layout on desktop.                |

Main directory pages should reuse the visual structure while supplying their own
entries and explanations. Subpages can choose sections that fit the subject;
they do not all need a directory, an identical learning path, or a trace. Each
section should add information rather than repeat the introduction. Write for
students taking their first computer science courses and explain new terms with
concrete examples.

The page eyebrow identifies the top-level category. A Sorting page and a Bubble
Sort lesson both use `eyebrow="Algorithms"` on `TopicHeader`; the Bubble Sort
lesson already does this. Section eyebrows such as "Overview" are separate
text-only labels. The current Algorithms
page omits its page eyebrow and supplies "All levels" and "Self-paced" metadata.

Sidebar entries must match existing section IDs. The Algorithms page uses
`topics` and `overview`, plus `start-here` only when recommended lessons are
available; ordinary `#id` anchors target those sections. `TopicDirectory`
currently owns the fixed ID `topics`, so use one
directory per page. Breadcrumb arrays are still supplied explicitly; automatic
generation is [planned contributor work](#planned-contributor-feature-automatic-breadcrumbs).

Both sorting lessons use native `details` and `summary` elements for practice
answers. Put the header padding on `summary`, with answer content in a separate
padded wrapper. This lets the full collapsed header row toggle the disclosure,
including its blank padding, and retains native keyboard behavior. Padding the
outer `details` instead creates nonclickable space around the summary.

The Sorting page uses the same layout with a directory and two article sections.
Its `overview` explains sorting and shows `[4, 1, 3]` becoming `[1, 3, 4]` in a
description list. Each label and value pair is grouped in a `div` so it occupies
one grid cell. The example stacks on small screens and uses two columns from
Tailwind's `sm` breakpoint. The `why-sort` section explains practical uses. Its
sidebar targets `topics`, `overview`, and `why-sort`.

### Directory data and filtering

`algorithmDirectoryItems` in `src/pages/Algorithms.tsx` is derived by filtering
`publishedPages` for URLs starting with `/algorithms/`. It includes all published
descendants, including broad subjects and individual lessons, rather than only
immediate children. There is no separate manual directory-entry array.

The shared `DirectoryItem` type combines common `title`, `description`, and `to`
fields with one of two kinds:

- `kind: "topic"` displays "Lessons and examples". It does not have difficulty,
  complexity, or trace-availability fields.
- `kind: "algorithm"` requires `difficulty`, `complexity`, and `hasLiveTrace`.
  The difficulty is Beginner, Intermediate, or Advanced. `complexity` is the
  displayed time-complexity summary, including its average or worst-case
  qualification. `hasLiveTrace` controls the optional "Live trace" badge.

Bubble Sort is marked Beginner with `published: true` and `hasLiveTrace: true`.
It appears alongside Sorting in the Algorithms directory and displays the Live
trace card badge. Its lesson header reads difficulty and complexity from the
same metadata object, and conditionally adds a highlighted Interactive trace
row. Trace availability is an independent claim that must correspond to a working
trace. Keep unfinished pages unpublished before merging.
The isolated card test changes
the flag on sample data to verify the badge; it does not enable a trace in the
application. Extend the entry model when future lesson kinds need different
metadata rather than requiring algorithm complexity on every concept or topic.

Inside `SortingPage`, `sortingItems` filters the same `publishedPages` array with
`page.to.startsWith("/algorithms/sorting/")`. The comparison uses derived URLs,
not source filenames. The trailing slash excludes Sorting's own URL,
`/algorithms/sorting`, while admitting nested lesson URLs. This directory has no
published results when all nested lessons are drafts; Bubble Sort is currently
published and appears here.

`TopicDirectory` keeps only `query` and `difficulty` in state. It calculates
`filteredItems` during rendering; no effect or second state array is needed.
Search trims surrounding whitespace and matches titles or descriptions without
case sensitivity. "All levels" includes both kinds. A specific difficulty keeps
only algorithm entries with that exact difficulty. Both the text and difficulty
conditions must match.

The visible count uses a polite live region and singular/plural result text.
When the filtered array is empty, the grid shows a message suggesting another
search or difficulty. Each input is associated with a visually hidden label.
Its bordered wrapper uses `focus-within` to show the brand-colored focus state;
the select fills its wrapper so its padded area also opens the control.

### Recommended lessons

`recommendedLessons` in `Algorithms.tsx` is a curated list of URLs and teaching
descriptions. It defines an intentional learning order rather than discovering
pages. `availableLessons` uses `flatMap` and `publishedPages.find` to keep only
recommendations whose URLs have a published page, adding the title from that
page's metadata. Unpublished and nonexistent destinations are omitted.

Both the `start-here` section and its "Where to start" sidebar entry use
`availableLessons.length > 0`. This keeps the sidebar aligned with actual
sections and avoids showing an empty recommendation heading. Panels use their
URLs as React keys and display numbers starting at `01`. Each panel owns its
border, so empty grid columns do not look like part of a single large panel.

### Responsive topic layout

- Topic headers and article layouts use their desktop arrangements from 801px.
- `TopicBody` gives the article a flexible column, the sidebar 220px, and the
  space between them 80px. Article sections are separated by 72px.
- `OnThisPage` is hidden below 801px. On desktop it has content-sized height and
  `position: sticky; top: 100px`, so it stays within the body layout rather than
  remaining fixed over the footer. Visible sticky movement requires enough
  article height and page scrolling.
- The directory has one column below 561px, two from 561px, and three from 901px.
- The recommended lesson panels use one column below 651px and three from 651px.

## Automatic page catalog

The catalog connects content files, metadata, routes, and directory listings:

```text
src/pages/**/metadata.ts + src/pages/**/page.tsx
                        |
                 buildPageCatalog
                        |
                    pageCatalog
                        |
              filter published: true
                        |
                  publishedPages
                  /            \
          App route entries    Algorithms directory and recommendations
```

| File                                                                | Responsibility                                                                                               |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [`catalog/pageTypes.ts`](../src/catalog/pageTypes.ts)               | Defines the `PageMetadata` discriminated union.                                                              |
| [`catalog/pageCatalog.ts`](../src/catalog/pageCatalog.ts)           | Uses Vite glob imports to discover files, calls the builder, and exports `pageCatalog` and `publishedPages`. |
| [`catalog/buildPageCatalog.ts`](../src/catalog/buildPageCatalog.ts) | Validates matching files and returns metadata, derived URLs, and page components without depending on Vite.  |

### File and metadata convention

For example:

```text
src/pages/algorithms/sorting/bubble-sort/
  metadata.ts
  page.tsx
```

`metadata.ts` exports a named `metadata` object checked against `PageMetadata`.
Bubble Sort uses `const metadata = { ... } satisfies PageMetadata`, preserving
its algorithm-specific fields for direct use in its page. Catalog entries still
use the mixed `PageMetadata` type, so consumers check `kind` before reading
algorithm-only fields.
`page.tsx` default-exports a React component. The builder removes the glob key's
`../pages` prefix and `/metadata.ts` suffix, producing
`/algorithms/sorting/bubble-sort`. Metadata does not contain a `to` field.

All metadata requires `title`, `description`, `published`, and `kind`.
`kind: "topic"` has no additional fields. `kind: "algorithm"` also requires
`difficulty`, `complexity`, and `hasLiveTrace`, matching the directory's card
contract. Keep metadata separate from the component's exports for React Fast
Refresh compatibility.

The builder first checks that every discovered page has metadata. It then pairs
each metadata file with a page, throwing if that component is missing. Both
checks apply to drafts as well as published pages. Successful entries contain
`{ ...metadata, to, Component }`. The three builder tests use supplied file maps
to check the resulting entry and both missing-file errors.

### Discovery and publication

Both `import.meta.glob` calls in `pageCatalog.ts` use `eager: true`; named import
selection loads `metadata`, while default import selection loads page components.
These imports run when the module loads, including draft imports. Pages are
not lazy-loaded. The TypeScript glob generic states the expected export type;
the `PageMetadata` annotation or `satisfies PageMetadata` checks each authored
metadata object.

An automatically discovered page that imports the catalog creates an import cycle:
the catalog imports the page, and that page imports the catalog. Sorting reads and
filters `publishedPages` inside its component function, after module initialization,
rather than at the top of its file. Follow this pattern in other discovered
directory pages so they do not access the catalog before it is initialized.

`pageCatalog` contains all discovered pairs. `publishedPages` filters that array
using the `published` flag. `App` maps this subset to full-path `Route` elements;
the Algorithms directory selects the same subset by its `/algorithms/` prefix.
Draft URLs therefore reach the wildcard 404 route, and drafts have no directory
card. Setting `published: true` registers the route and includes its card without
editing a second array. Curated recommendations appear only for published matches.

The Bubble Sort page contains breadcrumbs, header metadata, an animated cell
trace using `createBubbleSortTrace`, a worked pass, a reusable code view,
time/memory explanations, and a practice exercise. It is currently published.
The navbar, footer,
homepage category links, and explicit breadcrumb arrays are maintained separately;
the catalog does not generate them. The existing home and Algorithms root routes
remain manual in `App`; avoid defining a catalog page at the same URL.

## Routing and static hosting

React Router runs in declarative mode. `BrowserRouter` supplies browser history,
and `Routes` and `Route` in `App` choose the page component.

| Path                    | Current result                                |
| ----------------------- | --------------------------------------------- |
| `/`                     | Home page.                                    |
| `/algorithms`           | Searchable Algorithms directory.              |
| `/algorithms/sorting`   | Published Sorting topic and lesson directory. |
| A published catalog URL | Its discovered page component.                |
| Draft or unknown path   | Not-found page.                               |

The home and Algorithms routes are explicit. Nested content routes come from the
published catalog and use full paths in the same `Routes` element; their URL
slashes do not require another `Routes` element inside `AlgorithmsPage`.

The Algorithms navbar control opens a dropdown; it does not navigate directly to
`/algorithms`. Its Sorting link now opens `/algorithms/sorting` through the
published catalog route. Most other dropdown destinations are still planned pages
and use the not-found route.
The shared route prefixes and page routes in `SiteHeader` define the link URLs;
adding a navigation entry alone does not create its page.

The other main directory routes, including `/concepts`, `/data-structures`, and
`/patterns`, are not registered yet. Bubble Sort's URL opens its lesson when
published and reaches the not-found route when unpublished. Draft and unknown routes render the
shared header and footer around `NotFoundPage`. Its "Go Home" link targets `/`,
and "Explore Topics" targets `/algorithms`.

`BrowserRouter` uses ordinary paths rather than hash URLs. A production static
host must serve `index.html` for application paths when someone opens or refreshes
a nested URL. Existing asset requests should still serve the asset files. The
client-side wildcard route can display a not-found page only after the application
loads; it cannot configure the server's fallback behavior or HTTP status code.
The host and its fallback configuration have not been selected yet.

## Navigation behavior

`SiteHeader` renders desktop and mobile navigation from the same `headerNav`
array. Each menu has a label, route prefix, and dropdown page entries.

- `openMenu` identifies the expanded category, or is `null` when all categories
  are collapsed. A single value allows only one category to be open at a time.
- `isMobileMenuOpen` separately controls visibility of the entire mobile panel.
- Below Tailwind's default `md` breakpoint, 768px, the desktop category controls
  are hidden and the mobile toggle is shown. Mobile category links use a
  two-column grid. The desktop GitHub icon becomes a contribution link inside the
  mobile panel.
- Buttons use `aria-expanded` and `aria-controls` to describe their panels.
  Desktop and mobile category panels use distinct IDs. `NavLink` provides the
  current-page attribute used by the desktop links' brand-color styling.
- Pointer events outside the navbar close the category and mobile panel. The
  effect removes its document listener during cleanup.
- Escape closes the relevant desktop dropdown or the entire mobile panel and
  returns focus to its trigger. Mobile page links and the wordmark close both
  states when selected.
- Refs identify the navbar for outside-pointer checks and the mobile toggle for
  restoring focus.

The mobile toggle crossfades and rotates between the hamburger and close icons.
Its icon transition and the panel entrance animation respect reduced-motion
preferences. Icons come from `react-icons`.

The [icon license audit](icon-licenses.md) lists the four used sets and their
different notice requirements. The footer's `/credits` link makes author and
license information discoverable, and that page links to
[`public/THIRD_PARTY_NOTICES.txt`](../public/THIRD_PARTY_NOTICES.txt). This single
notice file preserves the React Icons MIT, Lucide ISC and Feather MIT, and Line
Awesome MIT notices, plus Font Awesome and Game Icons credits, license links,
and adaptation notes. It is copied into `dist/` by Vite and referenced using
`import.meta.env.BASE_URL` so the file link follows the configured deployment base.

## Shared styling

[`src/index.css`](../src/index.css) imports Tailwind CSS v4 and defines the shared
colors and Arial font stack in an `@theme` block. Components use utilities such as
`text-brand` and `text-text-secondary` instead of repeating color values.

The `@layer base` block provides document-wide defaults, text-selection colors,
and a visible keyboard-focus outline. It enables smooth anchor scrolling only
when the user has not requested reduced motion. The homepage `ExploreSection`
uses `scroll-mt-10` for its `#explore` target; topic sections and the directory
use `scroll-mt-28` to leave space above their anchor targets. These values control
scroll positioning rather than adding ordinary layout margins. Keeping defaults
in the base layer allows utility classes to override them. Use regular CSS when
a custom animation or other specific behavior needs it.

The current wordmark emphasizes `bit` using the brand color `#9B7BFF`; `Rab` and
`Notation` inherit the primary text color `#F2F3F5`. Shared shadow and animation
tokens support the header and hero illustration, while arbitrary-value utilities
retain specific surface colors, borders, and dimensions. The hero ring pulse and
link hover movement respect reduced-motion preferences. Decorative illustrations
are hidden from screen readers. Extend the existing layout and UI components when
new pages need shared behavior.

The 404 page uses its own centered composition and a static SVG branching-path
illustration. The homepage rings use CSS borders and positioning. Both
illustrations are decorative and hidden from screen readers; the 404 SVG is also
non-focusable. Reusing colors and typography does not require reusing the same
artwork on each page.

## Tooling and quality checks

- [`vite.config.ts`](../vite.config.ts) configures the React and Tailwind plugins
  and the Vitest environment and setup file.
- [`tsconfig.json`](../tsconfig.json) references separate TypeScript configurations
  for application code and Vite configuration.
- [`eslint.config.js`](../eslint.config.js) defines the lint rules, while
  [`.prettierrc.json`](../.prettierrc.json) selects the pinned Prettier version's
  default formatting conventions.
- [`.nvmrc`](../.nvmrc) records the tested Node version. CI reads that same file.

`npm run check` is the shared local and CI quality-check entry point. See
[Getting started](getting-started.md) for commands and
[Testing](testing.md) for the test structure and current coverage.

The [GitHub Actions workflow](../.github/workflows/ci.yml) defines the `quality`
job. GitHub's repository settings separately make that check required and require
pull requests for changes to `main`. Those protection settings are managed on
GitHub, not by the workflow file.

## Current algorithm implementations

[`src/algorithms/sorting/bubble-sort/bubbleSort.ts`](../src/algorithms/sorting/bubble-sort/bubbleSort.ts)
exports `bubbleSort(values, onStep?)`. It accepts a number array and an optional
callback receiving `ArrayTraceStep` values, returns a new array sorted from
smallest to largest, and leaves the input unchanged. It has no React, page, timer,
or rendering dependency. Existing callers can omit the callback.

The function copies the input, then compares adjacent values and swaps pairs
whose left value is larger. Each pass leaves the largest remaining value at the
right edge, so later passes exclude the already sorted suffix. A `swapped` flag
resets at the start of each pass and becomes true on a swap; a pass with no swaps
ends the sort early.

For `n` values, best-case time is `O(n)` on already sorted input; average and
worst-case time are `O(n²)`. The input copy uses `O(n)` extra space. The swapping
logic itself uses constant extra storage, but that does not make the complete
sorted-copy function an `O(1)`-space operation. Without a callback, optional calls
skip creating trace snapshots. With a callback, snapshot copying and storage add
the costs described below. The six unit tests cover representative orderings, empty and single-value
inputs, duplicates and negatives, a separate return array, and preserved input.

[`selectionSort.ts`](../src/algorithms/sorting/selection-sort/selectionSort.ts)
exports `selectionSort(values, onStep?)`. It also returns a new ascending array and leaves
the input unchanged. For each output position, it scans the remaining values,
remembers the index of the smallest, and swaps only when that index differs from
the output position. Sorting algorithms and their tests are grouped in individual
folders under `src/algorithms/sorting/`.

Selection Sort makes `O(n²)` comparisons even for already-sorted input and at most
`n - 1` swaps for a nonempty input. Its copy takes `O(n)` extra space. Six unit
tests cover mixed, sorted, reverse, empty, single-value, negative, zero, and
duplicate cases, plus the returned-copy and input-preservation contracts. Its
optional trace callback emits a starting snapshot, each actual comparison before
the comparison, each swap after exchanging the values, and a final sorted
snapshot. Every event copies the working array; already-placed values do not
produce swap events.
[`createSelectionSortTrace`](../src/algorithms/sorting/selection-sort/createSelectionSortTrace.ts)
collects those events by calling the existing implementation and returning its
steps. Five collector tests verify a complete recording with a nonadjacent swap,
three comparisons without swaps for sorted input, start/completion for empty and
single-value inputs, and independence of snapshots and input. Unlike Bubble Sort,
Selection Sort does not stop after a no-swap pass. Its page now composes
`TopicLayout`, breadcrumbs, `TopicHeader`, `ArrayInput`, and `TraceWindow` with
`ArrayVisualizer`. Inside the component, it calls
`useArrayTrace(createSelectionSortTrace, [4, 1, 3, 2])`; the input stays outside
the keyed window. Its sections include an overview, worked search, shared code
viewer with pseudocode and actual source, time/memory explanation, and practice.
The header reads difficulty and complexity from metadata and conditionally shows
the highlighted Interactive trace row. Both `published` and `hasLiveTrace` are
true for local preview. Two page tests verify comparisons before a nonadjacent
swap, preservation of values and counter text on invalid input, and error
clearing, playback/speed reset, and preserved input focus after a valid load.
Desktop/mobile lesson review is complete, including full-row practice toggling
by mouse, Enter, and Space on both sorting lessons.

## Current array trace recording

[`src/trace/arrayTraceStep.ts`](../src/trace/arrayTraceStep.ts) defines a shared
`ArrayTraceStep` union. Every step contains a `values: number[]` snapshot.
`start` and `complete` steps have no active indexes. `compare` and `swap` steps
also require an `indices: [number, number]` tuple identifying two array positions.

Bubble Sort reports `start` after copying the input, `compare` before testing
each neighboring pair, `swap` after exchanging that pair, and `complete` before
returning the result. Every event gets its own values array. Completion is
reported even for empty, single-value, and already sorted inputs.

[`createBubbleSortTrace`](../src/algorithms/sorting/bubble-sort/createBubbleSortTrace.ts)
collects those events: it creates a typed steps array, calls `bubbleSort` with a
callback that appends each event, and returns the collected `ArrayTraceStep[]`.
It reuses the sorting implementation rather than repeating its loops. These
functions run synchronously and record a sequence for later playback; they do
not animate or render anything. Five trace tests verify the event sequence and
indexes for a swap, a single no-swap pass on sorted input, start and completion
for empty and single-value inputs, and independence of snapshots and input. The
six algorithm tests separately exercise sorting without a callback.

## Current array input parsing

[`src/trace/parseArrayInput.ts`](../src/trace/parseArrayInput.ts) is a React-free
helper returning either `{ ok: true, values: number[] }` or
`{ ok: false, error: string }`. It accepts 1–12 comma-separated numbers whose
converted values are integers between -99 and 99, inclusive. Surrounding
whitespace, zero, negatives, and duplicates are supported.

The helper checks the entry count before converting values, then validates each
entry from left to right. Empty entries, non-integers, and out-of-range values
receive separate messages identifying the one-based entry number. Count and
range messages use the exported limits so instructions can share the same
constants. The shared array trace hook calls this helper when the Load Numbers
form is submitted. Invalid input displays the returned error and preserves the current
recording and selected step. Valid input clears the error and creates new frames
with `createArrayFrames(createTrace(result.values))`, using the generator supplied
by the lesson page.

## Current array trace hook

[`src/hooks/useArrayTrace.ts`](../src/hooks/useArrayTrace.ts) accepts a
`createTrace: ArrayTraceGenerator` callback and `initialValues: number[]`.
The callback takes numbers and returns `ArrayTraceStep[]`; Bubble Sort supplies
`createBubbleSortTrace`. The hook uses `createArrayFrames` to enrich the raw
steps with item IDs, keeping that conversion out of individual lesson pages.

It returns `inputText`, `setInputText`, `inputError`, `traceRun`, and
`handleLoadNumbers`. State initializer functions create the initial text and
recording when the hook's state is initialized; ordinary input edits do not
regenerate the recording. The initial values seed the state, and changing the
arguments on a rerender does not automatically replace it. A valid submission
uses the current generator callback, clears any error, and increments the run
ID. An invalid submission keeps the recording and run ID unchanged.

Four direct hook tests use a tracked generator that returns a single start
snapshot. They verify that the supplied generator initializes the recording,
raw steps become visual frames, ordinary editing and rerendering do not record
again, valid submissions pass parsed numbers and increment the ID even when
reloading identical input, and invalid input preserves the run without calling
the generator. A valid correction clears the previous error.

## Current code examples

[`src/components/code/CodeBlock.tsx`](../src/components/code/CodeBlock.tsx)
accepts `code: string` and `label: string`. It displays preformatted text in a
named region with system monospace typography, bounded height, scrolling, and
keyboard focus. This keeps snippet styling consistent across lessons.

[`src/components/code/CodeExample.tsx`](../src/components/code/CodeExample.tsx)
composes those blocks. Its required `source` prop supplies the implementation;
optional `pseudocode` renders above it. `language` controls the implementation
label and defaults to `TypeScript`. An optional `sourceDescription` explains
details specific to that implementation. Native `details` and `summary`
elements provide expansion without another React state variable.

The Bubble Sort page owns its pseudocode text and imports
`bubbleSort.ts?raw` as the displayed source. It passes both into `CodeExample`
inside the Code `TopicSection`. Other lessons can use different strings and
language labels with the same components. The source is rendered as text, not
executed. The page also uses `TopicBody` and `OnThisPage` for the overview,
interactive trace, worked pass, Code, time/memory, and practice sections. Both
sorting lessons now use the shared code display and have completed lesson review.

## Current array input form

[`src/components/trace/ArrayInput.tsx`](../src/components/trace/ArrayInput.tsx)
is a controlled component with four props:

- `value: string` is the page's editable text.
- `error: string | null` supplies the validation error, if any.
- `onChange: (value: string) => void` reports text edits.
- `onSubmit: () => void` asks the page to load the entered numbers.

The component renders the Numbers field, instructions derived from the exported
parser limits, an optional alert, and a Load Numbers button. It prevents the
browser's default form submission, so clicking the button or pressing Enter
calls the same callback. It does not parse numbers, run an algorithm, generate
trace frames, or store its own copy of the controlled text. `useId` gives each
instance distinct field, help, and error IDs. The input's `aria-describedby`
references its own instructions and optional error; `aria-invalid` reflects the
supplied error state.

The Bubble Sort page gets `inputText`, `inputError`, and
`traceRun: { id, steps }` from `useArrayTrace` and passes its handler to the form.
The hook increments the run ID only after a valid submission, and the page uses
that ID as the playback window's key. This remounts the window,
cancels its previous timer, and resets the selected step and speed to their
initial values. `ArrayInput` stays outside that keyed window, preserving its
DOM node and keyboard focus. Reloading identical values also creates a fresh
run. Tree and graph editors can be separate components chosen by their pages;
the generic window does not need an array/tree switch.

Three component tests cover controlled editing and button/Enter submission,
accessible help/error updates, and multiple independent instances. Two Bubble
Sort page tests verify loading and reloading recordings, playback and speed
reset, input focus, preserving the current recording on invalid input, and
clearing errors after a valid load.

## Current playback

[`src/playback/useTracePlayback.ts`](../src/playback/useTracePlayback.ts) accepts
`stepCount`, the number of recorded trace steps, and an optional `delayMs` argument
defaulting to 500. It returns `stepIndex`, `next`,
`previous`, `reset`, `canNext`, `canPrevious`, `isPlaying`, `play`, `pause`, and `seek`.

The hook stores the selected index, initially zero, and an `isPlaying` flag,
initially false. Next advances one step
up to `stepCount - 1`; Previous moves back one step down to zero; Reset returns
to zero. Navigation uses functional state updates, and availability flags are
derived from the index and count rather than stored as additional state.

`seek(targetIndex)` accepts an integer step index, pauses playback, and clamps it
between zero and the final index with
`Math.max(0, Math.min(targetIndex, stepCount - 1))`. The outer lower bound keeps
an empty trace at index zero. Seeking selects an existing snapshot; it does not
run the algorithm again. The trace window's Timeline slider calls this action.

The consuming component keeps the actual steps, calls
`useTracePlayback(trace.length)`, and selects `trace[stepIndex]` for its renderer.
The hook does not inspect step contents or import the array trace type, so the
same navigation can serve array, tree, and graph renderers. For an empty trace,
index zero is a placeholder and both navigation flags are false; the component
must show an empty state instead of rendering a missing step.

Seventeen hook tests cover initialization, forward and backward boundaries, Reset,
empty and single-step traces, scheduled advancement and completion, pause/resume,
manual actions stopping playback, custom delays, delay changes, and unmount
cleanup, seeking bounds and empty traces, and seeking canceling autoplay.
The hook does not automatically reset when the supplied trace changes. Its
consumer must reset or remount playback when replacing a recording. Bubble Sort
does this with the run ID as the window's key; its page integration tests verify
replacement and reloading without losing input focus.

Play starts only when another step is available; Pause clears `isPlaying`.
Next, Previous, Reset, and Seek pause before changing the index. An effect schedules
one timeout using `delayMs` while playing and before the last step. Its callback advances
the index directly and stops playback if that advance reaches the end. A new
effect run schedules the following step, while cleanup cancels the previous
timeout when dependencies change or the component unmounts. This is a scheduled
delay rather than a real-time guarantee. The timer tests advance a fake clock to
verify the schedule and cancellation without waiting for real time to pass.

Changing `delayMs` cancels the pending timeout and starts a full wait using the
new delay, preserving the current index and playing state. It does not carry
elapsed time from the old delay into the new one. The trace window derives this
argument from its selected speed multiplier.

## Current trace window

[`src/components/trace/TraceWindow.tsx`](../src/components/trace/TraceWindow.tsx)
accepts generic `TraceWindowProps<TStep>`:

- `title: string` supplies the heading.
- `steps: TStep[]` contains the recorded sequence.
- `renderStep: (step: TStep) => ReactNode` supplies the selected step's display.

The same generic parameter connects the step list to its renderer. The window
stores `speed` in local state, initially 1, calls
`useTracePlayback(steps.length, 500 / speed)`, and selects `steps[stepIndex]`. It displays
the title and calls `renderStep` when that step exists. Otherwise it shows
"No steps recorded yet." without rendering navigation controls. Next and
Previous use the hook's availability flags. Play/Pause changes its label and
handler with `isPlaying`; Play is disabled when stopped at the end. Reset is
disabled at index zero only when stopped, remaining available to cancel playback
before its first tick.
The labeled Speed select offers 0.5×, 1×, and 2×. Its string value is converted
to a number before updating state. These multipliers give 1000ms, 500ms, and
250ms delays respectively; changing speed preserves the selected snapshot.
The Timeline range input shares the controls row and is limited to 128px. It
tracks `stepIndex`, advances in whole indexes, and calls `seek` on change, pausing
automatic playback. Its accessible value describes the one-based step and total.
The slider is disabled when fewer than two steps exist and is omitted for an
empty trace. Previous, Next, Play/Pause, and Reset include decorative 16px Lucide
icons beside their visible text, with the icon changing alongside Play/Pause.
The shared panel and controls use existing theme tokens. A wrapping header row
contains the title and a polite, atomic live counter displaying one-based step
numbers, or `Step 0 of 0` for an empty trace. Live announcements are off while
playing and polite while stopped, with atomic counter text. Native disabled buttons are visibly
muted, and enabled controls have brand-colored hover borders and keyboard focus.
Four integration tests use a supplied renderer for string steps to verify Next,
Previous, Reset, updated counter text, disabled boundary controls, and empty
state rendering without snapshot content or navigation buttons, Play/Pause and
resuming to completion, live-counter settings, and 0.5×/2× speed changes during
playback. These checks do
not verify computed colors, responsive layout, or motion.

The Bubble Sort page calls `useArrayTrace(createBubbleSortTrace, [4, 1, 3, 2])`
to initialize the input and recording state. It passes
the current recording to the window with a renderer returning
`<ArrayVisualizer step={step} />`. Clicking a navigation button
selects an existing step rather than recording the sort again. Comparison steps
can have the same values as the preceding snapshot; movement in value order
appears at swap steps. Load Numbers replaces the recording only after validation;
the cells animate between recorded positions when reduced motion is not enabled.

## Current array cell visualizer

[`src/components/visualizations/ArrayVisualizer.tsx`](../src/components/visualizations/ArrayVisualizer.tsx)
accepts one `step: ArrayFrame`. `createArrayFrames` enriches the recorded steps
with `{ id, value }` items, assigning IDs from starting positions and exchanging
their order on swap events. The visualizer keys cells by those stable IDs,
including for duplicate values. It renders cells in consistent ID order and uses
their snapshot indexes for horizontal transforms, keeping DOM moves from
interrupting CSS transitions. A separate `sr-only` ordered list follows
`step.items` in snapshot order and is labeled "Array values". The animated list
is `aria-hidden`, preventing its ID order from becoming the accessible reading
order or causing duplicate value announcements. The visualizer establishes a
relative positioning context to keep its hidden list inside the scroll area.
The trace window uses safe centering: short arrays stay centered, while arrays
wider than the panel align to its start so the first cell remains reachable.

For comparison and swap steps, the renderer selects `step.indices`; otherwise
its active-index list is empty. The list is explicitly typed as `number[]` so
the tuple-or-empty-array expression supports numeric `includes` checks. Active
comparison cells get violet text, borders, and a subtle violet background.
Swapping cells use gold/amber, and every cell becomes green/emerald at completion.
Other cells use the shared panel surface. A message selected by `step.kind`
distinguishes start, comparison, swap, and completion states. Cell transforms use
200ms ease-in-out transitions under `motion-safe`; reduced-motion users receive
the selected positions immediately. Two frame tests verify duplicate identities,
preservation of earlier frames, and a nonadjacent swap that leaves intervening
items in place. One renderer test verifies accessible list order before
and after a swap and that only one list is exposed to role queries. Browser
movement and actual screen-reader checks remain separate from these DOM tests.

## Planned application boundaries

`src/pages/` and `src/components/` provide page composition and shared UI, while
`src/algorithms/` contains independent algorithm logic and its algorithm-specific
trace collector. `src/trace/` defines the shared array step type and input parser, and
`src/playback/` contains index navigation and timed playback. Generic panels and the first
array renderer live under `src/components/trace/` and
`src/components/visualizations/`. The controlled array input also lives under
`src/components/trace/`. Broader trace validation remains future work. The additional areas
below are proposed, not existing directories. Introduce
them when the first feature needs them rather than creating empty scaffolding in
advance.

| Area       | Responsibility                                                                             |
| ---------- | ------------------------------------------------------------------------------------------ |
| `content/` | Optional separation of lesson explanations, examples, and exercises from page composition. |

Page discovery and publication metadata already live beside their pages in
`src/pages/**/metadata.ts`. A future content area would not replace that catalog
convention without an explicit design change.

The intended data flow is:

```text
Validated input -> algorithm execution and trace generation -> preserved steps
                                                                   |
                                                              playback
                                                                   |
                                                              selected step
                                                               /         \
                                                     visualization     explanation
```

Algorithm logic must not manipulate React components or control animation timers.
Trace generation records what happened; playback chooses which recorded step to
show; rendering and educational content explain that step. The exact interface
for array steps, index navigation, and initial timed playback is now in place;
other domains, input replacement, and additional rendering interfaces remain design work.

## Snapshot storage and remaining trace work

The first array trace records complete snapshots. This makes
previous-step navigation and timeline seeking straightforward. For `S` snapshots
of an array containing `n` elements, copied array storage costs roughly `O(S * n)`.
Copying those arrays also adds `O(S * n)` time beyond the ordinary sorting work.
Snapshots must preserve earlier states when later execution changes working data.

Event deltas can reduce repeated state but require reconstruction when seeking.
Checkpoints combine occasional snapshots with deltas at the cost of more playback
and validation complexity. Revisit these alternatives after measuring the first
implementation. Trace storage overhead should be explained separately from the
algorithm's own auxiliary space.

The initial array step format, Bubble Sort and Selection Sort recordings, bounded array input, and
per-run playback reset are implemented. General trace limits, runtime trace
validation, and additional renderers remain to be built. Other input domains
will need their own validation and limits. Bubble Sort and Selection Sort are
the first two complete algorithm lessons.

## Planned reusable trace interface

The shared trace window is now reused by both sorting lessons. Further algorithm
and data-structure lessons should use the same boundaries. A lesson supplies its display name, input values, and a function
that generates the trace. The name is a label; the supplied function determines
the actual execution steps. Do not select algorithm behavior from a title string.

The current responsibilities and planned extensions are:

- `TraceWindow` supplies the shared panel, heading, step counter, and playback
  controls. Domain-specific input stays outside the keyed window; the supplied
  renderer handles the current-step visualization and explanation.
- Shared playback state tracks the current step, play/pause, stepping, reset,
  speed, and seeking without inspecting array, tree, or graph internals.
- The window accepts the step list and a renderer through a render prop or
  children callback. Keep its step type generic so it is not tied to number arrays.
- `ArrayVisualizer` renders numeric snapshots as numbered cells. Bar mode is
  planned; add a display option when both modes are needed.
- A future `TreeVisualizer` would render nodes and parent/child connections. Its snapshots
  need topology as well as values. A graph renderer likewise needs vertices and
  edges, with its own highlighting information.
- Labels such as "value" or "node" belong to the relevant domain interface.
  Changing a label alone does not provide the data needed to render a tree.

Both `createBubbleSortTrace` and `createSelectionSortTrace` now supply recordings
through the same hook, generic window, numbered-cell renderer, and separate
reusable input. Add other renderers when those lessons arrive. Bar mode,
additional domains, and extensions to the initial prop API remain planned.

### Array swap motion

Show a subtle position exchange when two array items swap, rather than only
replacing their displayed numbers or changing bar heights. Use short, restrained
movement, initially around 180–220ms at normal playback speed, with a clear
comparison highlight and no large bounce or decorative effects. Respect reduced
motion preferences with immediate state changes and useful static highlighting.

The renderer owns animation; algorithm execution and trace recording remain
synchronous and independent of animation timers. Use the selected step's kind
and affected indexes together with the previous snapshot to determine movement.
Playback speed, rapid stepping, Reset, and seeking must leave the visual state
aligned with the selected snapshot and cancel obsolete movement as needed.

Stable item identities and the initial horizontal movement are implemented using
`ArrayFrame.items`, stable visual DOM order, and CSS transform transitions.
Playback-speed coordination and broader motion verification remain future work.

## Planned contributor feature: automatic breadcrumbs

Keep explicit breadcrumb items for now. Reserve automatic breadcrumb generation
as a future open-source contribution: derive parent links from the current URL
and resolve readable labels from shared route or topic data, so each page can
render `<Breadcrumbs />` without supplying its own array.

The feature should preserve the accessible breadcrumb navigation, hide decorative
separators from screen readers, and mark the current page with `aria-current`.
Include tests for the home page, nested paths, readable labels, and unknown paths.
This is planned work, not implemented behavior.

## Planned feature: inline definitions

Add a reusable `TermDefinition` component backed by a shared glossary. Marked
words should offer plain-language definitions, optional context, and concrete
examples without requiring readers to leave the lesson. A dotted underline can
identify available explanations.

Support pointer hover, keyboard focus, and touch. Short, non-interactive
definitions can use a tooltip; richer content with links needs an appropriate
popover interaction. Let readers move onto the explanation without losing it,
provide dismissal with Escape, and keep the panel readable within the viewport.
See the [W3C hover-and-focus guidance](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).

Allow `ReactNode` in description props where inline glossary components are
needed; ordinary strings should remain valid. Add interaction tests for opening,
dismissal, accessible relationships, and reuse of glossary entries, plus browser
checks for positioning and touch behavior. This feature is recorded for later
and is not implemented yet.

## Decisions to revisit

- Choose a static host and configure the application-path fallback required by
  `BrowserRouter`.
- Confirm the mobile interaction model for complex tree and graph visualizers.
- Design trace interfaces and playback behavior through small examples and tests.
- Add browser tests for actual styling and complete user workflows.
- Treat pasted JavaScript or TypeScript execution as a later feature with its own
  isolation and resource-limit design. It should produce the same trace contract
  consumed by playback and visualizers.

Continue the website foundation by adding category content and basic educational
pages. Complex visualizations belong to later milestones.
