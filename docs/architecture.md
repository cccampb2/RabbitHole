# Architecture

RabbitNotation is a frontend application built with React, TypeScript, and Vite.
The current foundation includes routing, a responsive homepage, a searchable
Algorithms directory, automatic page discovery, shared topic-page components,
navigation, a footer, and a 404 recovery page. Sorting is a published topic page;
Bubble Sort has an unpublished page scaffold. The other main directories, completed lessons, algorithm implementations,
execution traces, playback, and visualizers remain planned work.

This document separates the current implementation from the intended direction.
Update it as those boundaries become real code.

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
  document.

The application is currently frontend-only. Vite produces static assets in
`dist/` for deployment.

## Current components and pages

| File                                                                                                          | Responsibility                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [`components/layout/Container.tsx`](../src/components/layout/Container.tsx)                                   | Centers content within a maximum width of 1160px and provides responsive horizontal padding.                                               |
| [`components/layout/SiteHeader.tsx`](../src/components/layout/SiteHeader.tsx)                                 | Owns the navigation data, desktop dropdowns, mobile panel, event handling, and GitHub contribution links.                                  |
| [`components/layout/SiteFooter.tsx`](../src/components/layout/SiteFooter.tsx)                                 | Renders the shared wordmark, category navigation, GitHub link, open-source note, and copyright.                                            |
| [`components/ui/Wordmark.tsx`](../src/components/ui/Wordmark.tsx)                                             | Renders the shared RabbitNotation wordmark.                                                                                                |
| [`components/home/SectionHeading.tsx`](../src/components/home/SectionHeading.tsx)                             | Renders the shared section heading, eyebrow, and description from props.                                                                   |
| [`components/home/HomeHero.tsx`](../src/components/home/HomeHero.tsx)                                         | Composes the responsive headline, description, action links, note, and illustration.                                                       |
| [`components/home/HeroIllustration.tsx`](../src/components/home/HeroIllustration.tsx)                         | Renders the decorative rings, orbit outlines, center badge, labels, and reduced-motion-aware pulse.                                        |
| [`components/home/ExploreSection.tsx`](../src/components/home/ExploreSection.tsx)                             | Owns the category card data, section heading, and responsive grid.                                                                         |
| [`components/home/CategoryCard.tsx`](../src/components/home/CategoryCard.tsx)                                 | Renders a category link using its text, icon, destination, and accent-color props.                                                         |
| [`components/home/LearningLoop.tsx`](../src/components/home/LearningLoop.tsx)                                 | Owns the learning-step data and responsive grid within a full-width section background.                                                    |
| [`components/home/LearningStep.tsx`](../src/components/home/LearningStep.tsx)                                 | Renders one numbered learning step using its icon, title, and description props.                                                           |
| [`components/home/ContributionSection.tsx`](../src/components/home/ContributionSection.tsx)                   | Composes the contribution artwork, heading, description, and GitHub link.                                                                  |
| [`pages/HomePage.tsx`](../src/pages/HomePage.tsx)                                                             | Composes the hero, category cards, learning loop, and contribution section, with page-specific top spacing.                                |
| [`pages/Algorithms.tsx`](../src/pages/Algorithms.tsx)                                                         | Selects published algorithm-area pages, composes the directory and introduction, and filters curated recommendations and sidebar entries.  |
| [`pages/algorithms/sorting/page.tsx`](../src/pages/algorithms/sorting/page.tsx)                               | Composes the published Sorting topic, filters its lesson directory, and supplies the overview, example, practical uses, and sidebar links. |
| [`pages/algorithms/sorting/metadata.ts`](../src/pages/algorithms/sorting/metadata.ts)                         | Publishes Sorting as a topic with a title and description, without algorithm-specific metadata.                                            |
| [`pages/algorithms/sorting/bubble-sort/page.tsx`](../src/pages/algorithms/sorting/bubble-sort/page.tsx)       | Composes the unpublished Bubble Sort scaffold using breadcrumbs and a topic heading.                                                       |
| [`pages/algorithms/sorting/bubble-sort/metadata.ts`](../src/pages/algorithms/sorting/bubble-sort/metadata.ts) | Supplies Bubble Sort's title, description, publication status, kind, difficulty, complexity, and trace flag.                               |
| [`pages/NotFoundPage.tsx`](../src/pages/NotFoundPage.tsx)                                                     | Displays the centered 404 message, illustration, and links to the home page and Algorithms directory.                                      |
| [`components/not-found/NotFoundIllustration.tsx`](../src/components/not-found/NotFoundIllustration.tsx)       | Draws the decorative branching paths and missing destination using SVG.                                                                    |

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
scaffold already does this. Section eyebrows such as "Overview" are separate
text-only labels. The current Algorithms
page omits its page eyebrow and supplies "All levels" and "Self-paced" metadata.

Sidebar entries must match existing section IDs. The Algorithms page uses
`topics` and `overview`, plus `start-here` only when recommended lessons are
available; ordinary `#id` anchors target those sections. `TopicDirectory`
currently owns the fixed ID `topics`, so use one
directory per page. Breadcrumb arrays are still supplied explicitly; automatic
generation is [planned contributor work](#planned-contributor-feature-automatic-breadcrumbs).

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

The current Bubble Sort scaffold is marked Beginner, `published: false`, and
`hasLiveTrace: false`. Sorting is published as a topic and is the current result
in the Algorithms directory. Publication controls route and listing availability;
trace availability is an independent
claim that must correspond to a working trace. The isolated card test changes
the flag on sample data to verify the badge; it does not enable a trace in the
application. Extend the entry model when future lesson kinds need different
metadata rather than requiring algorithm complexity on every concept or topic.

Inside `SortingPage`, `sortingItems` filters the same `publishedPages` array with
`page.to.startsWith("/algorithms/sorting/")`. The comparison uses derived URLs,
not source filenames. The trailing slash excludes Sorting's own URL,
`/algorithms/sorting`, while admitting nested lesson URLs. This directory has no
published results while Bubble Sort is a draft.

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

`metadata.ts` exports a named `metadata` object annotated as `PageMetadata`.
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
the `PageMetadata` annotation checks each authored metadata object.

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

The current Bubble Sort scaffold contains breadcrumbs and a topic heading and is
unpublished. Keep it that way until its lesson is ready. The navbar, footer,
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
`/patterns`, are not registered yet. The Bubble Sort scaffold's route is also
unavailable while it remains unpublished. Draft and unknown routes render the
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

## Planned application boundaries

`src/pages/` and `src/components/` already provide page composition and shared UI.
The computational areas below are proposed, not existing directories. Introduce
them when the first feature needs them rather than creating empty scaffolding in
advance.

| Area              | Responsibility                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------ |
| `algorithms/`     | Computer science logic that operates on data independently of React.                       |
| `trace/`          | Execution recording, preserved snapshots, operation metadata, and validation.              |
| `playback/`       | Selected step, play/pause state, speed, timers, and navigation through a trace.            |
| `visualizations/` | Rendering array, tree, or graph snapshots received as data.                                |
| `content/`        | Optional separation of lesson explanations, examples, and exercises from page composition. |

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
between algorithms and trace generation remains design work for the trace
milestone.

## Proposed first trace approach

Start with bounded, complete snapshots for the first array visualizer. This makes
previous-step navigation and timeline seeking straightforward. For `S` snapshots
of an array containing `n` elements, copied array storage costs roughly `O(S * n)`.
Snapshots must preserve earlier states when later execution changes working data.

Event deltas can reduce repeated state but require reconstruction when seeking.
Checkpoints combine occasional snapshots with deltas at the cost of more playback
and validation complexity. Revisit these alternatives after measuring the first
implementation. Trace storage overhead should be explained separately from the
algorithm's own auxiliary space.

These are proposals, not implemented contracts. Agree on the step format,
operation granularity, input and trace limits, and validation before implementing
the system. Bubble Sort will be the first complete algorithm lesson.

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
