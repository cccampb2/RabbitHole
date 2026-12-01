# Testing

RabbitNotation uses automated tests to check expected behavior and catch regressions.
This guide explains the current setup and how it will grow with the application.
For installation and the full command reference, see
[Getting started](getting-started.md).

## Current coverage

The suite currently contains 26 tests across six files:

| File                                                                                                | Tests | Coverage                                                                                                                                                |
| --------------------------------------------------------------------------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`src/App.test.tsx`](../src/App.test.tsx)                                                           | 5     | Home heading and brand class, the Algorithms route, unknown routes, and both 404 recovery links.                                                        |
| [`src/components/layout/SiteHeader.test.tsx`](../src/components/layout/SiteHeader.test.tsx)         | 10    | Desktop category dropdowns and mobile navigation interactions.                                                                                          |
| [`src/components/topics/TopicDirectory.test.tsx`](../src/components/topics/TopicDirectory.test.tsx) | 4     | Case-insensitive search, whitespace handling, description matching, clearing, difficulty selection, combined filters, result counts, and empty results. |
| [`src/pages/HomePage.test.tsx`](../src/pages/HomePage.test.tsx)                                     | 3     | The Explore anchor and target, category destinations, and both GitHub contribution links.                                                               |
| [`src/components/topics/DirectoryCard.test.tsx`](../src/components/topics/DirectoryCard.test.tsx)   | 1     | Algorithm difficulty and complexity text, plus hiding and showing the trace badge when props change.                                                    |
| [`src/catalog/buildPageCatalog.test.ts`](../src/catalog/buildPageCatalog.test.ts)                   | 3     | Metadata and component association, the derived URL, and errors for a page without metadata or metadata without a page.                                 |

The six desktop header tests cover opening, toggling closed, outside clicks,
Escape with focus restoration, switching between categories, and selecting a
page. The selection test also checks the Sorting link's destination.

The four mobile tests cover opening the panel, Escape with focus restoration,
outside clicks, and closing the panel after selecting a page. They check panel
content and the toggle's expanded state.

The App recovery tests start at an unknown route, click "Go Home" or "Explore
Topics", and verify the destination page's main heading. These exercise the
application's routes rather than checking only an `href` attribute.

The directory tests render `TopicDirectory` directly with the controlled data in
[`src/test/fixtures/directoryItems.ts`](../src/test/fixtures/directoryItems.ts).
They cover search and difficulty together, including a topic that matches the
search but must disappear under a lesson difficulty. They also check the empty
message and singular/plural count. These tests no longer render `AlgorithmsPage`
or depend on which real pages are published. The card test separately uses sample
data with `hasLiveTrace` changing from false to true; the real Bubble Sort
scaffold has no trace.

The catalog builder tests call the function directly with controlled file maps.
They do not discover real files, render pages, or test Vite's glob mechanism.
Publication-driven routes, recommendation visibility, and their sidebar link have
been checked manually; the current builder tests do not automate those behaviors.

Algorithm implementation, trace, playback, and browser tests will be added with
those features.
Playwright and browser test commands are not configured yet. Link assertions do
not establish that every linked page exists; most dropdown destinations currently
use the not-found route.

## What each tool does

| Tool                  | Responsibility                                                                                     |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| Vitest                | Finds and runs tests, provides assertions and lifecycle hooks, and reports results.                |
| React Testing Library | Renders React components and provides helpers for inspecting their output.                         |
| DOM Testing Library   | Supplies the underlying DOM queries used by React Testing Library.                                 |
| user-event            | Simulates interactions such as clicks, Tab navigation, and key presses.                            |
| jsdom                 | Provides browser-like objects such as `window` and `document` inside Node.                         |
| jest-dom              | Adds DOM assertions such as `toHaveTextContent`, `toHaveClass`, and `toBeInTheDocument` to Vitest. |

Despite its name, jest-dom supports Vitest. The Jest test runner is not part of
this project.

## Where tests belong

Keep unit and component tests beside the code they test:

```text
src/
  App.tsx
  App.test.tsx
  catalog/
    buildPageCatalog.ts
    buildPageCatalog.test.ts
  components/
    layout/
      SiteHeader.tsx
      SiteHeader.test.tsx
    topics/
      DirectoryCard.tsx
      DirectoryCard.test.tsx
      TopicDirectory.tsx
      TopicDirectory.test.tsx
  pages/
    Algorithms.tsx
    HomePage.tsx
    HomePage.test.tsx
  test/
    setup.ts
    fixtures/
      directoryItems.ts
```

Use `.test.ts` for tests containing ordinary TypeScript and `.test.tsx` when JSX
is needed. For example, a future `bubbleSort.test.ts` should live beside its
algorithm implementation.

`src/test/setup.ts` contains shared initialization. `src/test/fixtures/` contains
controlled sample inputs; the directory fixture includes a topic and two Beginner
algorithms regardless of real publication status. Tests spanning several features
can be added under `src/test/` as needed. Future
Playwright workflows will live separately under `tests/e2e/`, with test discovery
configured so each runner executes its own suite.

## Run the tests

Run the suite once:

```bash
npm run test
```

This executes `vitest run`, reports the results, and exits. A test failure produces
a failure status that local scripts and CI can detect.

Keep tests running while developing:

```bash
npm run test:watch
```

Watch mode runs the tests and stays open. Saving a test file reruns that file;
saving application code normally reruns test files that depend on it, directly or
indirectly. A shared component can therefore cause several test files to rerun.
Watch mode does not create tests automatically. Press `Ctrl+C` to stop it.

Before submitting a pull request, run `npm run check`. This includes the tests
alongside lint, formatting, TypeScript, and build checks.

To run only the header test file:

```bash
npm run test -- src/components/layout/SiteHeader.test.tsx
```

The `--` tells npm to forward the following argument to Vitest. The filename
restricts this run to the header tests; `--` by itself does not select tests, and
this command does not run the full quality-check sequence.

Use the same pattern for a different test file:

```bash
npm run test -- src/components/topics/TopicDirectory.test.tsx
```

## Understand a component test

Read the existing [App test](../src/App.test.tsx) as a worked example:

1. `it` registers a named test. Vitest executes the function passed to it.
2. `render` mounts `App` inside a `MemoryRouter` with an initial route. The router
   supplies the context needed by the component's routes and links.
3. `screen.getByRole("heading", { level: 1 })` finds the level-one heading. The
   test checks that it contains "Go deeper" and "Understand everything."
4. `screen.getByRole("link", { name: "RabbitNotation home" })` finds the header's
   home link. `within(homeLink).getByText("bit", { exact: true })` searches only
   inside that link for the branded text, avoiding the footer wordmark.
5. `expect(...)` starts an assertion, and its matcher states the expected result.

For example:

```ts
expect(homeLink).toHaveTextContent("RabbitNotation");
```

This checks whether the home link's text contains `RabbitNotation`. The class
assertion checks that the branded `bit` span has `text-brand` in its class list.

Aim for one behavior per `it` block. Related assertions can belong in the same
test. `describe` can group related tests as a suite grows.

## Find elements and check absence

Prefer semantic queries when they express how someone finds and uses the
interface. For example:

```ts
const button = screen.getByRole("button", { name: "Open navigation" });
```

Here, `name` means the accessible name. A text button can get its name from visible
text such as `Algorithms`; the icon-only mobile toggle gets its name from
`aria-label`. Its label changes to `Close navigation` while the panel is open.

This query option is not an HTML `name` attribute. For example:

```tsx
<label>
  <span className="sr-only">Search topics</span>
  <input type="search" />
</label>
```

The input is associated with its enclosing label. The label's text gives the
input its accessible name even though `sr-only` hides that text visually.
`screen.getByRole("searchbox", { name: "Search topics" })` returns the input,
not the label or span. Likewise, the single-choice difficulty select is found
with the `combobox` role and its label, "Filter algorithms by difficulty".

| Query                            | Behavior                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `getByRole` or `getByText`       | Returns a match immediately; throws if none or several match.                                          |
| `getAllByRole` or `getAllByText` | Returns an array of matches; throws if none match.                                                     |
| `queryByRole` or `queryByText`   | Returns `null` if nothing matches; useful for absence assertions. Throws if several match.             |
| `findByRole` or `findByText`     | Returns a Promise and waits for a match; use `await` when testing content that appears asynchronously. |

`getByText` matches DOM text. `getByRole` can additionally identify the
expected kind of control, such as a link or button. Exact string matches are
case-sensitive: `GitHub` and `Github` are different.

An exact `name` string must match the entire accessible name. A whole-card link
includes its heading and other text, so `name: "Algorithms"` will not match a
card whose name also contains its eyebrow and description. A regex such as
`name: /Algorithms/` matches that word within the longer name. Regex matches are
also case-sensitive unless the `i` flag is supplied.

`getAllByRole` is appropriate for the two homepage links named "Contribute on
GitHub". The existing test checks that both exist, then checks each destination.
The directory tests query level-three card headings to identify the filtered
cards. Their isolated render contains no separate recommended-lesson links.

In a header-only test, before the mobile panel opens, test the contribution link's
absence with a `queryBy` query:

```ts
expect(
  screen.queryByRole("link", { name: "Contribute on GitHub" }),
).not.toBeInTheDocument();
```

Using `getByRole` here would throw before the absence assertion could run.
Adding `.not` to the matcher cannot prevent an earlier `getByRole` failure.

## Test interactions and routing

The [header tests](../src/components/layout/SiteHeader.test.tsx) import `userEvent`
from `@testing-library/user-event`. Each interaction test uses an `async` callback,
creates a user with `userEvent.setup()`, and renders `SiteHeader` inside a
`MemoryRouter` before searching for controls.

Create the user before rendering. Await interactions so their events and React
updates complete before the next assertion. Examples from the existing tests
include:

```ts
await user.click(button);
await user.tab();
await user.keyboard("{Escape}");
```

These simulate clicking, moving focus with Tab, and pressing Escape. The Escape
tests move focus into the open panel first, then check both that it closes and
that focus returns to its trigger. Clicking the trigger and immediately pressing
Escape alone would not establish that focus returns from a child control.

`toHaveAttribute("aria-expanded", "true")` checks the control's reported open state.
`toHaveFocus()` checks the focused element. These are assertions about component
behavior and DOM state, not animation or layout.

The [TopicDirectory tests](../src/components/topics/TopicDirectory.test.tsx) use the same setup for
search and difficulty interactions:

```ts
await user.type(search, " LINEAR ");
await user.clear(search);
await user.selectOptions(filter, "Beginner");
```

These enter text, clear the field, and select an option by its `value`.
`selectOptions(filter, "all")` resets the difficulty. The option's `value`, not
its HTML `id`, is what the change handler reads. Directory assertions check
visible card headings, the empty-results message, and text such as "1 result"
and "0 results" after those interactions.

`MemoryRouter` supplies router context and keeps route history in memory rather
than changing the browser's address bar. `initialEntries` selects the starting
route. `App` tests render the application's `Routes`, so clicking a recovery link
can render the destination page. Header, homepage, card, and directory tests
render their subjects without the application's route table. They still need
router context because the components use `Link`, but checking an `href` in those
tests does not prove the destination page exists.

For mobile category selection, use `within` to restrict searches to the mobile
panel. The existing test checks that the `mobile-navigation` element exists, then
uses `within(panel)` to find its Algorithms button and Sorting link. Desktop and
mobile controls share accessible names; jsdom does not apply the responsive
stylesheet that hides one version in a real browser. Scoping prevents ambiguous
matches.

## Test changed props

The [DirectoryCard test](../src/components/topics/DirectoryCard.test.tsx) uses a
typed `DirectoryItem` fixture: sample input to the component, separate from the
real directory entries. It starts with `hasLiveTrace: false`, checks the
difficulty and complexity, and verifies that "Live trace" is absent.

`render` returns a `rerender` helper. The test uses it to update the existing
component's props while keeping the same router wrapper:

```tsx
rerender(
  <MemoryRouter>
    <DirectoryCard {...algorithm} hasLiveTrace={true} />
  </MemoryRouter>,
);
```

Here `algorithm` is the fixture defined in that test. The explicit prop comes
after the spread, so it overrides the fixture's false value. The next assertion
checks that the badge appears. This verifies the response to changed props; it
does not implement a trace or change the application's catalog.

These synchronous output and prop checks do not need `userEvent` or an `async`
callback. Await simulated user interactions and asynchronous rendered updates
when they are part of the behavior being tested.

## Test functions directly

A regular function does not need React rendering. Import it, call it with a known
input, and assert its return value or other intended effects.

For an algorithm, useful cases will include empty input, one element, duplicates,
already ordered input, and reverse order where applicable. Check the documented
input-mutation policy and other invariants as well as the final result.

`toBe` compares primitive values or checks whether references point to the same
object. Use `toEqual` to compare the contents of arrays or objects. Tests should
express the function's agreed contract rather than duplicate its implementation.

The existing [catalog builder tests](../src/catalog/buildPageCatalog.test.ts)
demonstrate this without React rendering. Each supplies file-map objects like the
ones produced by Vite:

```ts
const Page = () => null;

const catalog = buildPageCatalog(
  { "../pages/algorithms/sorting/metadata.ts": metadata },
  { "../pages/algorithms/sorting/page.tsx": Page },
);

expect(catalog).toEqual([
  { ...metadata, to: "/algorithms/sorting", Component: Page },
]);
```

Here `metadata` is a `PageMetadata` fixture defined inside the test, and `Page`
is a placeholder component returning no UI. The assertion verifies that the
builder preserves the metadata, derives the URL, and selects the matching
component. This stays independent of changes to the real page catalog.

For expected errors, wrap the call in a function so Vitest can execute and catch
it:

```ts
expect(() => {
  buildPageCatalog(
    {},
    {
      "../pages/algorithms/sorting/page.tsx": Page,
    },
  );
}).toThrow("Missing page metadata: ../pages/algorithms/sorting/metadata.ts");
```

The reverse test supplies metadata with an empty page map and checks the
`Missing page component` error. Run all three with:

```bash
npm run test -- src/catalog/buildPageCatalog.test.ts
```

The current default test environment is jsdom. That does not require every test
to render a component. Pure logic tests can use a Node environment as the suite
grows.

## Shared setup and imports

[`vite.config.ts`](../vite.config.ts) selects jsdom and registers
[`src/test/setup.ts`](../src/test/setup.ts) as a setup file. The setup runs before
each test file and:

- Imports `@testing-library/jest-dom/vitest` to enable DOM matchers.
- Registers `afterEach(cleanup)` to unmount rendered components and remove their
  test containers after every test.

Test files explicitly import helpers such as `it`, `expect`, and `describe` from
`vitest`. React rendering helpers come from `@testing-library/react`, and
`MemoryRouter` comes from `react-router`.

Each test must render its own subject. Cleanup removes the previous test's DOM;
rendering a header in one test does not make it available to the next test.

If you have used Jest, the basic test structure and many assertions will look
familiar. Vitest's mocking helpers use `vi`; mocking behavior has differences we
will document when mocks become necessary.

## Styling and browser behavior

The current class assertion verifies that `bit` receives `text-brand`. It does not
verify that the stylesheet turns that class into the intended purple. A changed
token value or an overriding CSS rule could leave the class test passing.

When Playwright is introduced, add a browser test for the wordmark's computed
colors: `bit` should use brand purple `#9B7BFF`, while `Rab` and `Notation` inherit the
primary text color `#F2F3F5`. This is planned coverage, not an existing check.

Real-browser tests will also cover important navigation and playback workflows.
The current jsdom suite does not establish that layout, fonts, responsive styles,
or visual appearance are correct in a real browser. In particular, the mobile
interaction tests exercise state and event handling; they do not verify the
768px breakpoint, icon crossfade, reduced-motion behavior, or panel dimensions.
Inspect those in a real browser until automated browser coverage is introduced.

The homepage anchor test checks its `href` and that an element with the target ID
exists. It does not verify smooth scrolling, scroll offsets, or whether the
floating header covers the target. The directory tests verify state changes and
rendered results; they do not verify responsive columns, native select popup
appearance, or the sticky sidebar. The 404 tests verify routing and recovery,
not the appearance of its SVG illustration.

## Manual browser checklist

Run the app and inspect desktop and mobile widths before submitting UI changes:

| Area               | Check                                                                                                                                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Header             | Desktop dropdowns and mobile navigation switch at 768px; outside clicks close menus; Escape closes menus and returns keyboard focus to the trigger.                                                                      |
| Homepage           | Start Exploring reaches the category section with the heading visible below the header; category and contribution links have the intended destinations.                                                                  |
| Directory          | Search titles and descriptions with mixed case and surrounding spaces; clear the search; change and reset difficulty; combine both controls and check result counts and empty results.                                   |
| Directory controls | Tab shows a purple outer border on the search and difficulty controls; the select's padded area opens it; controls wrap without horizontal overflow.                                                                     |
| Publication        | Temporarily publish a local scaffold: its generated URL and directory card should work. Mark it unpublished again: its card disappears and the URL shows 404. Restore draft status before committing unfinished content. |
| Recommendations    | Only published recommendations appear, in curated order. With none available, the section and its "Where to start" sidebar link disappear together. A single panel's border should not enclose empty grid columns.       |
| Article            | Sidebar anchors reach existing sections; the sidebar is hidden below 801px and stays within the article layout when sticky on desktop; lesson panels stack below 651px.                                                  |
| Sorting topic      | The Algorithms card and navbar Sorting link open `/algorithms/sorting`; the page does not list itself. Its three sidebar anchors work, and its before-and-after pairs stay together when stacked or side by side.        |
| Card grid          | Directory cards use one column below 561px, two from 561px, and three from 901px; text and metadata remain readable.                                                                                                     |
| 404                | An unknown URL shows the centered page and illustration; Go Home opens `/`; Explore Topics opens `/algorithms`; recovery links have visible keyboard focus.                                                              |
| Motion and layout  | Reduced-motion settings suppress optional animations and smooth scrolling; no content overlaps or causes sideways scrolling.                                                                                             |

The current catalog contains the published Sorting topic and an unpublished
Bubble Sort scaffold. The Algorithms directory lists Sorting; the Sorting
directory has no published lessons yet. Filtering tests still use fixtures.
Navbar destinations for planned pages and draft catalog URLs show the 404 page;
published directory cards should lead to their generated routes. Use the
[routing guide](architecture.md#routing-and-static-hosting) to distinguish expected
404s from broken published links. As lesson content and additional difficulty
levels are added, expand behavior tests for those cases.

## Investigate failures

- Read the failing test name, error, and reported source line.
- For a failed assertion, compare the expected and received values.
- For a failed query, inspect the rendered DOM included in the error and check
  whether the component exposes the expected role or text.
- For an import or environment error, investigate the setup before changing the
  behavior assertion.
- If Vitest reports no tests found, check the filename and test location.

Fix regressions in the implementation. When behavior intentionally changes,
review and update the relevant tests alongside that change.

## Pull-request checks

The [Quality Checks workflow](../.github/workflows/ci.yml) runs `npm run check` on
pull requests and pushes to `main`. The `quality` job is required for merging.

A failed test leaves the pushed commits on GitHub and prevents merging while the
required check is failing. Push a fix to the same pull-request branch to rerun
the checks. Passing tests verify their stated expectations; maintainers also
review the change's correctness, scope, and maintainability.
