# Testing

RabbitNotation uses automated tests to check expected behavior and catch regressions.
This guide explains the current setup and how it will grow with the application.
For installation and the full command reference, see
[Getting started](getting-started.md).

## Current coverage

The suite currently contains 85 tests across eighteen files:

| File                                                                                                                                                  | Tests | Coverage                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`src/App.test.tsx`](../src/App.test.tsx)                                                                                                             | 7     | Home heading and brand class, Algorithms and Credits routes, unknown routes, 404 recovery, Credits author/license/notice links, and footer navigation to Credits.                                          |
| [`src/components/layout/SiteHeader.test.tsx`](../src/components/layout/SiteHeader.test.tsx)                                                           | 10    | Desktop category dropdowns and mobile navigation interactions.                                                                                                                                             |
| [`src/components/topics/TopicDirectory.test.tsx`](../src/components/topics/TopicDirectory.test.tsx)                                                   | 4     | Case-insensitive search, whitespace handling, description matching, clearing, difficulty selection, combined filters, result counts, and empty results.                                                    |
| [`src/pages/HomePage.test.tsx`](../src/pages/HomePage.test.tsx)                                                                                       | 3     | The Explore anchor and target, category destinations, and both GitHub contribution links.                                                                                                                  |
| [`src/components/topics/DirectoryCard.test.tsx`](../src/components/topics/DirectoryCard.test.tsx)                                                     | 1     | Algorithm difficulty and complexity text, plus hiding and showing the trace badge when props change.                                                                                                       |
| [`src/catalog/buildPageCatalog.test.ts`](../src/catalog/buildPageCatalog.test.ts)                                                                     | 3     | Metadata and component association, the derived URL, and errors for a page without metadata or metadata without a page.                                                                                    |
| [`src/algorithms/sorting/bubble-sort/bubbleSort.test.ts`](../src/algorithms/sorting/bubble-sort/bubbleSort.test.ts)                                   | 6     | Mixed order, empty and single-value inputs, sorted and reverse-ordered inputs, negatives and duplicates, separate return arrays, and input preservation.                                                   |
| [`src/algorithms/sorting/selection-sort/selectionSort.test.ts`](../src/algorithms/sorting/selection-sort/selectionSort.test.ts)                       | 6     | Mixed order, empty and single-value inputs, already-sorted input with a separate return array, reverse-order input preservation, and negatives, zero, and duplicates.                                      |
| [`src/algorithms/sorting/selection-sort/createSelectionSortTrace.test.ts`](../src/algorithms/sorting/selection-sort/createSelectionSortTrace.test.ts) | 5     | Ordered snapshots and a nonadjacent swap, comparisons without swaps on sorted input, empty/single-value lifecycles, and snapshot/input independence.                                                       |
| [`src/algorithms/sorting/bubble-sort/createBubbleSortTrace.test.ts`](../src/algorithms/sorting/bubble-sort/createBubbleSortTrace.test.ts)             | 5     | Trace event order and indexes, one no-swap pass for sorted input, empty and single-value lifecycles, and independent snapshots and input.                                                                  |
| [`src/playback/useTracePlayback.test.ts`](../src/playback/useTracePlayback.test.ts)                                                                   | 17    | Initial state, navigation and seek bounds, Reset, empty and single-step traces, timed advancement and completion, custom delays and delay changes, pause/resume, manual cancellation, and unmount cleanup. |
| [`src/components/trace/TraceWindow.test.tsx`](../src/components/trace/TraceWindow.test.tsx)                                                           | 4     | Manual navigation, counter and supplied renderer updates, disabled boundaries, empty state, Play/Pause and resuming to completion, live-counter settings, and speed selection during playback.             |
| [`src/components/visualizations/createArrayFrames.test.ts`](../src/components/visualizations/createArrayFrames.test.ts)                               | 2     | Stable item IDs for duplicates and nonadjacent swaps, with intervening items and earlier frames preserved.                                                                                                 |
| [`src/components/visualizations/ArrayVisualizer.test.tsx`](../src/components/visualizations/ArrayVisualizer.test.tsx)                                 | 1     | Accessible array order before and after a swap, without exposing a duplicate animated list.                                                                                                                |
| [`src/components/trace/ArrayInput.test.tsx`](../src/components/trace/ArrayInput.test.tsx)                                                             | 3     | Controlled editing, button and Enter submission, accessible instructions/errors, and unique associations for multiple instances.                                                                           |
| [`src/pages/algorithms/sorting/bubble-sort/page.test.tsx`](../src/pages/algorithms/sorting/bubble-sort/page.test.tsx)                                 | 2     | Validated loading and reloading, playback and speed reset, preserved input focus, and keeping the current trace on invalid input before a valid correction.                                                |
| [`src/pages/algorithms/sorting/selection-sort/page.test.tsx`](../src/pages/algorithms/sorting/selection-sort/page.test.tsx)                           | 2     | Comparisons before a nonadjacent swap, preserving values and counter text on invalid input, valid-load error clearing, playback/speed reset, and input focus.                                              |
| [`src/hooks/useArrayTrace.test.ts`](../src/hooks/useArrayTrace.test.ts)                                                                               | 4     | Supplied generator initialization and frame conversion, editing without rerecording, valid loads and run IDs, and invalid-input preservation followed by valid correction.                                 |

The six desktop header tests cover opening, toggling closed, outside clicks,
Escape with focus restoration, switching between categories, and selecting a
page. The selection test also checks the Sorting link's destination.

The four mobile tests cover opening the panel, Escape with focus restoration,
outside clicks, and closing the panel after selecting a page. They check panel
content and the toggle's expanded state.

The App recovery tests start at an unknown route, click "Go Home" or "Explore
Topics", and verify the destination page's main heading. These exercise the
application's routes rather than checking only an `href` attribute.

The Credits tests render `/credits` directly to verify its heading and the Game
Icons and Font Awesome author and license links, including the supplied
"Hamburger menu" title and the public notices URL. A separate user-event test
clicks Credits within the shared footer and verifies the destination heading
and the request to scroll to the top. These two cases mock `window.scrollTo`
inside their own group because jsdom does not implement browser scrolling; the
mock is restored after each test. Desktop and mobile browser checks separately
verify the actual layout, absence of horizontal overflow, and footer navigation.
These tests cover attribution presentation and navigation; production copying
of the full notices is verified against the built file, not by jsdom.

The directory tests render `TopicDirectory` directly with the controlled data in
[`src/test/fixtures/directoryItems.ts`](../src/test/fixtures/directoryItems.ts).
They cover search and difficulty together, including a topic that matches the
search but must disappear under a lesson difficulty. They also check the empty
message and singular/plural count. These tests no longer render `AlgorithmsPage`
or depend on which real pages are published. The card test separately uses sample
data with `hasLiveTrace` changing from false to true; the real Bubble Sort
page has an animated cell trace with active-pair highlights, operation labels,
and playback controls. Its real metadata now enables the trace badge; its header
also conditionally shows the highlighted Interactive trace row. The fixture card
test verifies both badge states independently of the real page's publication.

The catalog builder tests call the function directly with controlled file maps.
They do not discover real files, render pages, or test Vite's glob mechanism.
Publication-driven routes, recommendation visibility, and their sidebar link have
been checked manually; the current builder tests do not automate those behaviors.

Bubble Sort's six tests call the pure function without rendering React. They
verify the sorted-copy contract, including a different returned array for sorted
input and unchanged original values when reverse-ordered input is sorted. They
do not measure comparison counts or prove the early-exit optimization's runtime.
They also do not pass the optional trace callback. The five separate
`createBubbleSortTrace` tests verify that recording through that callback produces
the expected event sequence, comparison and swap indexes, lifecycle steps for
empty and single-value arrays, and independent snapshots. A sorted three-value
input produces exactly two comparisons and no swaps, checking early exit for
that input without asserting timing.

Further algorithm, trace, playback, and browser tests will be added with those
features.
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
  algorithms/
    sorting/
      bubble-sort/
        bubbleSort.ts
        bubbleSort.test.ts
        createBubbleSortTrace.ts
        createBubbleSortTrace.test.ts
      selection-sort/
        selectionSort.ts
        selectionSort.test.ts
        createSelectionSortTrace.ts
        createSelectionSortTrace.test.ts
  catalog/
    buildPageCatalog.ts
    buildPageCatalog.test.ts
  components/
    code/
      CodeBlock.tsx
      CodeExample.tsx
    layout/
      SiteHeader.tsx
      SiteHeader.test.tsx
    topics/
      DirectoryCard.tsx
      DirectoryCard.test.tsx
      TopicDirectory.tsx
      TopicDirectory.test.tsx
    trace/
      ArrayInput.tsx
      ArrayInput.test.tsx
      TraceWindow.tsx
      TraceWindow.test.tsx
    visualizations/
      ArrayVisualizer.tsx
      ArrayVisualizer.test.tsx
      arrayFrameTypes.ts
      createArrayFrames.ts
      createArrayFrames.test.ts
  pages/
    Algorithms.tsx
    HomePage.tsx
    HomePage.test.tsx
    algorithms/
      sorting/
        bubble-sort/
          page.tsx
          page.test.tsx
        selection-sort/
          page.tsx
          page.test.tsx
  hooks/
    useArrayTrace.ts
    useArrayTrace.test.ts
  playback/
    useTracePlayback.ts
    useTracePlayback.test.ts
  test/
    setup.ts
    fixtures/
      directoryItems.ts
  trace/
    arrayTraceStep.ts
    parseArrayInput.ts
```

Use `.test.ts` for tests containing ordinary TypeScript and `.test.tsx` when JSX
is needed. `bubbleSort.test.ts` lives beside its algorithm implementation.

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

The current [Bubble Sort tests](../src/algorithms/sorting/bubble-sort/bubbleSort.test.ts)
import `bubbleSort`, call it with numeric arrays, and use `toEqual` for expected
values. No DOM or router is involved. Run them with:

```bash
npm run test -- src/algorithms/sorting/bubble-sort/bubbleSort.test.ts
```

The sorted-copy contract needs more than a sorted result. These two checks
express different promises:

```ts
const input = [5, 4, 3, 2, 1];
const result = bubbleSort(input);

expect(result).not.toBe(input);
expect(input).toEqual([5, 4, 3, 2, 1]);
```

The first checks that the returned array is a separate object. The second checks
that the original values and order were preserved. A function could modify its
input and then copy it, so checking separate references alone would not verify
input preservation. The existing test also checks the sorted result.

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

## Test recorded traces

Run the trace tests with:

```bash
npm run test -- src/algorithms/sorting/bubble-sort/createBubbleSortTrace.test.ts
```

For input `[2, 1]`, the expected trace is a start snapshot, comparison at indexes
`[0, 1]`, swap at those indexes, and a completion snapshot. The comparison
contains `[2, 1]`; the swap contains `[1, 2]`. A whole-array `toEqual` assertion
checks event order, values, indexes, and the number of steps together.

`ArrayTraceStep` is a union: start and completion steps have no `indices`.
Checking a step's `kind` with `expect` does not narrow its TypeScript type for a
later property access. Use a whole-object assertion, or narrow the type with an
ordinary `if` checking for `compare` or `swap` before reading `indices`.

The independence test intentionally edits the first and swap snapshots after
recording. It checks that the comparison and completion snapshots still contain
their original values and that input remains unchanged. This catches arrays
shared between steps that should be separate, even when their initial contents
are equal. Together with the event-sequence test, it checks preservation of past
states during sorting and independence after recording. The snapshots are
separate mutable arrays, not frozen objects.

These tests verify recording data. They do not exercise playback, visual
highlighting, input limits, or rendering; those features remain to be built.

## Test a stateful hook

The [playback tests](../src/playback/useTracePlayback.test.ts) use `renderHook`
from React Testing Library to run `useTracePlayback` inside a test component.
Read the hook's latest returned object through `result.current`:

```ts
const { result } = renderHook(() => useTracePlayback(3));
expect(result.current.stepIndex).toBe(0);
```

Directly invoking a hook action changes React state. Wrap that call in `act`
from the same library so updates finish before the next assertion:

```ts
act(() => {
  result.current.next();
});

expect(result.current.stepIndex).toBe(1);
```

The forward and backward tests check an intermediate index and then attempt to
pass the boundary. The Reset test first verifies that playback left index zero.
These preconditions prevent a test from passing when an action does nothing.
Tests use `toBe` for number and boolean values; `toEqual` also works for those
primitives, while arrays and objects usually need content comparisons.

The eight manual cases use a fixed count for each hook instance. The two seek
cases verify jumping to an intermediate index, clamping above and below the
valid range, updated navigation flags, and retaining index zero with navigation
disabled for an empty trace. Nine additional
cases in `describe("automatic playback")` verify the timer behavior:

- No advancement before 500ms, advancement at 500ms, and stopping at the last step.
- A supplied 1000ms delay, with no advancement at 999ms and advancement at 1000ms.
- Changing the delay during playback, canceling the old timeout and waiting the
  full new delay while preserving the index and playing state.
- Pausing at an intermediate position and resuming from it.
- Next, Previous, and Reset canceling automatic advancement (one case per action).
- Seeking to an intermediate step canceling automatic advancement and preserving
  the requested position after the clock advances further.
- Unmounting canceling the pending timeout.

`beforeEach` calls `vi.useFakeTimers()` only for tests in that group. The test
controls the clock with `vi.advanceTimersByTime(...)`; it still runs the real
hook and timeout callback. Wrap clock advancement in `act` because the callback
updates React state. Start playback and advance time in separate `act` blocks so
React can run the effect and schedule its timeout first. Advance successive
ticks in separate blocks too: each render schedules the next timeout.

The group's `afterEach` unmounts rendered hooks with `cleanup()` before calling
`vi.useRealTimers()`. This lets effect cleanup cancel fake timers before the real
clock is restored. `vi.getTimerCount()` checks that a pending timeout disappears
on unmount.

These seventeen hook cases do not verify changing recordings, rendered controls, or
visualization. Four separate `TraceWindow` integration tests verify manual button
navigation, the supplied renderer, Play/Pause, and speed selection.
The timeline slider is connected to the tested seek action, but its input wiring
is not yet covered by a window test. Additional visualizers remain future work.

## Test the trace window

Run its four tests with:

```bash
npm run test -- src/components/trace/TraceWindow.test.tsx
```

The navigation test renders `TraceWindow` with string steps `First`, `Second`,
and `Third`, plus a `renderStep` callback displaying each string in a paragraph.
This exercises its generic API without importing an algorithm or array step type.
It uses `userEvent.setup()` and awaited button clicks to check selected content,
counter updates, Previous, Reset, and disabled controls at the boundaries.

The empty-state test supplies no steps and a renderer that would display
"Unexpected step". It checks the empty message and `Step 0 of 0`, then verifies
that the renderer's content and all buttons are absent. `queryByText` supports
the absence check; `queryAllByRole("button")` returns an array whose expected
length is zero.

The two cases in `describe("automatic playback controls")` use fake timers and
string snapshots. The first clicks Play, advances to the second snapshot, pauses,
checks that time no longer advances the display, then resumes to completion. It
also checks the Play/Pause labels, the disabled Play button at completion, and
the counter's live-announcement setting while playing and stopped.

The second starts at 1×, changes the Speed combobox to 2× during playback, and
checks advancement after 250ms. It then selects 0.5× and checks advancement after
1000ms. Assertions immediately before each deadline verify that playback does
not advance early. This tests the selector-to-hook connection, not just the
selected option's value.

These timer-focused cases use synchronous `fireEvent.click` and
`fireEvent.change` for DOM events, with `act` around manual clock advancement.
This avoids an async user-event/fake-timer compatibility issue in the installed
Testing Library version. The existing manual navigation case continues to use
awaited `userEvent` interactions. The group unmounts the window before restoring
real timers.

The window has no routing dependency, so these tests do not use `MemoryRouter`.
They verify interactions and rendered output, not cell colors, layout, or swap
animation. Input replacement remains outside these window tests; the hook tests
also cover timed advancement and cancellation independently of rendered controls.

## Test shared array trace state

Run the hook's four tests with:

```bash
npm run test -- src/hooks/useArrayTrace.test.ts
```

`vi.fn(recordStart)` wraps a small test generator so the tests can observe its
arguments and call counts. It returns a single starting snapshot and performs
no sorting. The hook still uses the real parser and frame converter, so the
tests verify that the supplied generator's data reaches the visual recording.

The four cases cover:

- Initial input text, no error, run ID zero, and item IDs added to the returned
  snapshot.
- Editing and ordinary rerendering preserving the same recording without calling
  the generator again.
- Parsing whitespace, zero, negatives, and duplicates for a valid load, then
  incrementing the run ID on an identical reload too.
- Invalid input preserving the recording and text without invoking the generator,
  followed by a valid correction that clears the error.

Text edits and submission use separate `act` blocks so the handler reads the
latest state. These tests exercise shared recording state; playback timers and
visual behavior remain covered separately.

## Test array input and lesson integration

Run the shared form's three tests with:

```bash
npm run test -- src/components/trace/ArrayInput.test.tsx
```

A small stateful test component owns the input value and passes it into
`ArrayInput`, just as a lesson page would. The test edits that value and submits
using both Load Numbers and Enter, checking that editing alone does not submit.
The error test uses `rerender` to supply and remove an error and checks the
input's accessible description and invalid state. The multiple-instance test
verifies that each field points to its own error instead of sharing fixed IDs.

Run the two Bubble Sort page tests with:

```bash
npm run test -- src/pages/algorithms/sorting/bubble-sort/page.test.tsx
```

These tests render the real page inside `MemoryRouter`, including the form,
shared `useArrayTrace` hook, parser, recording functions, playback window, and
array renderer. They check
that typing preserves the current recording and submitting valid input selects
the new recording's first step at 1× speed. Reloading the same numbers must reset
the recording again. The input keeps focus across these updates, protecting its
position outside the keyed playback window. The invalid-input case preserves
the current values and step, exposes the error as the field's description, and
then clears it after valid input containing zero and repeated negative values.
These checks do not verify horizontal scrolling or animated movement.

Run Selection Sort's two page tests with:

```bash
npm run test -- src/pages/algorithms/sorting/selection-sort/page.test.tsx
```

The first loads `[3, 2, 1]` through the real form. Two Next clicks leave the values
unchanged while comparisons are selected; the third swaps positions 0 and 2,
producing `[1, 2, 3]`. This protects the page's algorithm-specific wiring rather
than only checking that a trace window renders.

The second saves the current values and counter text, submits `3,,1`, and verifies
the error and unchanged recording. A valid load of `0,-2,-2` clears the error,
returns playback to step 1 and speed 1, and preserves input focus. Save counter
text with `.textContent` and compare it with a fresh query; keeping a DOM element
reference alone does not preserve its previous text. Use `toHaveValue("1")` to
check the selected speed: a select's text includes every option, regardless of
which one is selected. These tests use the shared accessible Array values list
and do not measure colors, animations, or layout.

## Test visualization identities and reading order

Run the visualization regression tests with:

```bash
npm run test -- src/components/visualizations
```

The frame test records `[2, 1, 2]` and builds visual frames. The two equal values
start with different IDs. It checks the original item assignments, the first
swap's ID/value pairs, and the completion frame so position changes cannot
silently assign an item a different value or identity.

A second frame test supplies a comparison and a nonadjacent swap of positions 0
and 3 in `[4, 2, 3, 1]`. It checks that the outside items exchange identities,
the middle items retain theirs, and earlier frames stay unchanged. This verifies
the shared adapter supports swapping sorts beyond Bubble Sort's adjacent pairs.

The renderer test uses explicit starting and swap frames, independent of the
frame builder. `rerender` changes the selected frame; `within` restricts list-item
queries to the named accessible list. Its contents must change from `2, 1, 2` to
`1, 2, 2`, and default role queries must expose only one list. The animated list
stays in stable ID order for transitions and is hidden from the accessibility
tree; the separate accessible list follows snapshot order.

These tests verify data associations and accessible DOM structure. They do not
verify CSS transition smoothness, computed colors, narrow-screen scrolling,
reduced-motion behavior, or actual screen-reader speech. Inspect those in a
browser alongside the existing manual checks.

The [sorting lesson walkthrough](adding-a-sorting-lesson.md) was also exercised
in a temporary project copy with a separate sorting implementation and its own
trace collector. Its starter metadata and page compiled directly from the guide.
Temporary integration checks verified draft and published routing, automatic
cards in both directories, nonadjacent swap identities, valid loads, input errors,
playback reset, and source display without editing shared routing or directories.
Those temporary checks are not included in the suite count above, and no example
lesson is shipped with the app. When shared interfaces change, repeat that
walkthrough or use a real second algorithm contribution to verify the guide.

The browser check covered desktop and 390px mobile layouts, centered four-value
traces, reachability of both ends of a 12-value trace, absence of horizontal page
overflow, keyboard seeking to completion, and the actual source viewer. This
exposed and corrected unsafe centering and a hidden-list positioning issue in
the shared visualizer. Keep checking maximum-length inputs when changing its
layout; jsdom does not measure these scroll and positioning behaviors.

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

For both Bubble Sort and Selection Sort, check the practice disclosure by
clicking blank space near the top, bottom, and right edge of its header row.
Each point should toggle the answer. Tab to the summary and check Enter and
Space; clicking inside the expanded answer should leave it open. Keep this check
in the browser, since jsdom does not measure padding or mouse hit areas.

| Area               | Check                                                                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header             | Desktop dropdowns and mobile navigation switch at 768px; outside clicks close menus; Escape closes menus and returns keyboard focus to the trigger.                                                                       |
| Homepage           | Start Exploring reaches the category section with the heading visible below the header; category and contribution links have the intended destinations.                                                                   |
| Directory          | Search titles and descriptions with mixed case and surrounding spaces; clear the search; change and reset difficulty; combine both controls and check result counts and empty results.                                    |
| Directory controls | Tab shows a purple outer border on the search and difficulty controls; the select's padded area opens it; controls wrap without horizontal overflow.                                                                      |
| Publication        | Temporarily publish a local scaffold: its generated URL and directory card should work. Mark it unpublished again: its card disappears and the URL shows 404. Restore draft status before committing unfinished content.  |
| Recommendations    | Only published recommendations appear, in curated order. With none available, the section and its "Where to start" sidebar link disappear together. A single panel's border should not enclose empty grid columns.        |
| Article            | Sidebar anchors reach existing sections; the sidebar is hidden below 801px and stays within the article layout when sticky on desktop; lesson panels stack below 651px.                                                   |
| Code examples      | Pseudocode is visible; the implementation starts collapsed and toggles with the mouse or keyboard. Expanded source matches the algorithm file, code blocks accept keyboard focus, and long lines scroll inside the panel. |
| Sorting topic      | The Algorithms card and navbar Sorting link open `/algorithms/sorting`; the page does not list itself. Its three sidebar anchors work, and its before-and-after pairs stay together when stacked or side by side.         |
| Card grid          | Directory cards use one column below 561px, two from 561px, and three from 901px; text and metadata remain readable.                                                                                                      |
| 404                | An unknown URL shows the centered page and illustration; Go Home opens `/`; Explore Topics opens `/algorithms`; recovery links have visible keyboard focus.                                                               |
| Motion and layout  | Reduced-motion settings suppress optional animations and smooth scrolling; no content overlaps or causes sideways scrolling.                                                                                              |

The catalog currently contains published Sorting, Bubble Sort, and Selection
Sort pages. Both algorithms appear in both directories with Live trace badges;
Bubble Sort also appears in the curated recommendations. Its
`hasLiveTrace: true` enables the card badge. During lesson review, check the
header's Beginner, O(n²) average and worst, and purple Interactive trace rows at
desktop and mobile widths. Unpublishing Bubble Sort removes its cards and
recommendation and makes its URL show the 404 page. Filtering tests
use fixtures regardless of these publication settings.
Selection Sort's header shows Beginner, O(n²) comparisons, and Interactive trace.
Its two page integration tests complement six algorithm tests and five collector
tests. Inspect the layout, code and practice disclosures, and trace controls in
the browser before merging.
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
