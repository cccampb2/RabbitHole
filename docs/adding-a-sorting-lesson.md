# Add a sorting lesson

This guide takes a new sorting algorithm from a function to a discoverable lesson
with the existing input, animated cells, playback controls, code viewer, and page
layout. Follow [Contributing](../CONTRIBUTING.md#set-up-your-working-copy) for setup
and coordinating the work first. No new packages are needed.

The example names below are **Selection Sort**. You write its algorithm and
explanation; Bubble Sort is the working reference. For a different algorithm,
change the names, file paths, description, difficulty, and complexity claims.
Do not copy Bubble Sort's implementation and publish it under another name.

Selection Sort's pure function and six algorithm tests now exist under
`src/algorithms/sorting/selection-sort/`. The function also emits trace snapshots
through an optional callback and has a collector with five tests. Its preview
page reuses the shared input and trace components and contains the lesson's
explanation, worked search, code, complexity, and practice. Two page tests cover
its algorithm wiring, validation, playback reset, and input focus. Desktop/mobile
review is complete, including the practice disclosure's padding and keyboard
behavior on both sorting lessons. Use the
examples below to follow that integration or adapt the names
for a different contribution; avoid replacing existing work without coordinating.

## 1. Check whether the current trace fits

The existing array renderer supports a fixed-length array of numbers sorted from
smallest to largest using comparisons and pair swaps. It accepts swaps between
any two valid positions, not just neighboring positions. Selection Sort can use
this contract.

It does **not** yet describe shifts, individual writes, merging temporary arrays,
pivots, buckets, or tree operations. An insertion sort implemented with shifts or
a merge sort implemented with writes needs an agreed extension to the trace and
renderer first. Do not label writes as swaps: the animation tracks individual
items by swapping their identities. Generic playback can be reused with other
step shapes, but this array adapter cannot interpret them yet.

The shared form accepts 1–12 whole numbers between -99 and 99, including zero,
negative numbers, and duplicates. An algorithm with narrower requirements needs
appropriate validation and help text before using that form unchanged. The pure
function should still handle empty and single-value arrays in its own tests.

## 2. Write and test the algorithm

Create these files:

```text
src/algorithms/sorting/selection-sort/
  selectionSort.ts
  selectionSort.test.ts
  createSelectionSortTrace.ts
  createSelectionSortTrace.test.ts
src/pages/algorithms/sorting/selection-sort/
  metadata.ts
  page.tsx
  page.test.tsx
```

Keep the sorting logic in `selectionSort.ts`, separate from React. Follow the
signature in [bubbleSort.ts](../src/algorithms/sorting/bubble-sort/bubbleSort.ts): accept
`values: number[]`, an optional `onStep: (step: ArrayTraceStep) => void` callback,
and return a sorted `number[]`. Import the event type with:

```ts
import type { ArrayTraceStep } from "../../../trace/arrayTraceStep";
```

Start with a copy (`const sorted = [...values]`) so the input stays unchanged.
First test the correct result without using React or the trace. Include unordered,
sorted, reverse-ordered, empty, single-value, negative, zero, and duplicate inputs.
Check both input preservation and that the returned array is a separate object.
Use [Bubble Sort's tests](../src/algorithms/sorting/bubble-sort/bubbleSort.test.ts) as examples,
but test your own algorithm's behavior.

Once sorting works, record these events through the optional callback. These are
fragments to put inside the algorithm; `left` and `right` are the actual positions
your algorithm is comparing or swapping:

```ts
// Once, before any comparisons or changes.
onStep?.({ kind: "start", values: [...sorted] });

// Before comparing the two current values.
onStep?.({ kind: "compare", values: [...sorted], indices: [left, right] });

// AFTER exchanging those two positions in sorted.
onStep?.({ kind: "swap", values: [...sorted], indices: [left, right] });

// Once, when sorting is finished, including for empty/single-value inputs.
onStep?.({ kind: "complete", values: [...sorted] });
```

Each event needs its own `[...sorted]` snapshot. Passing `values: sorted` lets
later changes overwrite the history. Use zero-based, in-bounds indexes; a swap
must exchange exactly those two positions, keep the array length unchanged, and
be recorded once. Do not silently reorder values between events. `compare` leaves
the order unchanged, and `complete` must contain the final sorted result. The
frame adapter trusts this contract; runtime trace validation is not implemented.

## 3. Collect the events

Put this in `createSelectionSortTrace.ts` after your algorithm accepts the optional
callback:

```ts
import { selectionSort } from "./selectionSort";
import type { ArrayTraceStep } from "../../../trace/arrayTraceStep";

export function createSelectionSortTrace(values: number[]): ArrayTraceStep[] {
  const steps: ArrayTraceStep[] = [];

  selectionSort(values, (step) => {
    steps.push(step);
  });

  return steps;
}
```

The collector records events; it does not sort a second time or convert them into
display frames. `useArrayTrace` handles the frame conversion later.

Test a small exact recording, the final sorted snapshot, unchanged input,
independent snapshots, and empty/single-value recordings. Include a **nonadjacent
swap**, such as the first swap for `[3, 2, 1]`, to exercise Selection Sort's actual
behavior. Do not reuse Bubble Sort's event counts: different algorithms take
different steps.

## 4. Describe the page

Put this in `src/pages/algorithms/sorting/selection-sort/metadata.ts`:

```ts
import type { PageMetadata } from "../../../../catalog/pageTypes";

export const metadata = {
  title: "Selection Sort",
  description: "Find the smallest remaining value and move it into place.",
  published: false,
  kind: "algorithm",
  difficulty: "Beginner",
  complexity: "O(n²) comparisons",
  hasLiveTrace: false,
} satisfies PageMetadata;
```

The folder supplies `/algorithms/sorting/selection-sort`; there is no URL field.
`satisfies` checks the metadata shape while preserving its specific fields for the
page. `published` controls routing and directory visibility. `hasLiveTrace`
controls the badge, and should become true only after the interactive trace works.
Neither flag creates an implementation.

## 5. Compose the page from shared components

After the algorithm and collector exist, this is a complete starter `page.tsx`.
The text is a starting point; add a worked example, accurate time/memory
explanation, prerequisites, and practice before publishing a finished lesson.

```tsx
import { LuBookOpen, LuCheck, LuClock } from "react-icons/lu";
import Breadcrumbs from "../../../../components/topics/Breadcrumbs";
import TopicLayout from "../../../../components/topics/TopicLayout";
import TopicHeader from "../../../../components/topics/TopicHeader";
import TopicBody from "../../../../components/topics/TopicBody";
import TopicSection from "../../../../components/topics/TopicSection";
import OnThisPage from "../../../../components/topics/OnThisPage";
import ArrayInput from "../../../../components/trace/ArrayInput";
import TraceWindow from "../../../../components/trace/TraceWindow";
import ArrayVisualizer from "../../../../components/visualizations/ArrayVisualizer";
import CodeExample from "../../../../components/code/CodeExample";
import { useArrayTrace } from "../../../../hooks/useArrayTrace";
import { createSelectionSortTrace } from "../../../../algorithms/sorting/selection-sort/createSelectionSortTrace";
import source from "../../../../algorithms/sorting/selection-sort/selectionSort.ts?raw";
import { metadata } from "./metadata";

export default function SelectionSortPage() {
  const { inputText, setInputText, inputError, traceRun, handleLoadNumbers } =
    useArrayTrace(createSelectionSortTrace, [4, 1, 3, 2]);

  return (
    <TopicLayout>
      <Breadcrumbs
        items={[
          { label: "RabbitNotation", to: "/" },
          { label: "Algorithms", to: "/algorithms" },
          { label: "Sorting", to: "/algorithms/sorting" },
          { label: metadata.title },
        ]}
      />
      <TopicHeader
        eyebrow="Algorithms"
        title={metadata.title}
        description={metadata.description}
        metadata={[
          { label: metadata.difficulty, icon: <LuBookOpen /> },
          { label: metadata.complexity, icon: <LuClock /> },
          ...(metadata.hasLiveTrace
            ? [
                {
                  label: "Interactive trace",
                  icon: <LuCheck />,
                  highlight: true,
                },
              ]
            : []),
        ]}
      />
      <TopicBody
        sidebar={
          <OnThisPage
            sections={[
              { id: "overview", label: "The idea" },
              { id: "trace", label: "Interactive trace" },
              { id: "code", label: "Code" },
            ]}
          />
        }
      >
        <TopicSection
          id="overview"
          eyebrow="The idea"
          title="Find the next smallest value."
          description="Look through the values that still need sorting. Find the smallest one, swap it into the next position, and repeat with the remaining values."
        />
        <section
          id="trace"
          aria-label="Interactive Selection Sort trace"
          className="min-w-0 scroll-mt-28"
        >
          <ArrayInput
            value={inputText}
            error={inputError}
            onChange={setInputText}
            onSubmit={handleLoadNumbers}
          />
          <TraceWindow
            key={traceRun.id}
            title={`${metadata.title} trace`}
            steps={traceRun.steps}
            renderStep={(step) => <ArrayVisualizer step={step} />}
          />
        </section>
        <TopicSection id="code" eyebrow="Code" title="Read the implementation.">
          <CodeExample source={source} />
        </TopicSection>
      </TopicBody>
    </TopicLayout>
  );
}
```

What you are reusing:

| Part                        | Responsibility                                                           |
| --------------------------- | ------------------------------------------------------------------------ |
| Your function and collector | Produce this algorithm's result and recorded steps.                      |
| `useArrayTrace`             | Own the editable input, validation, display frames, and recording ID.    |
| `ArrayInput`                | Render the labeled form, shared limits, errors, and Load Numbers button. |
| `TraceWindow`               | Play, pause, step, reset, seek, and change speed for any recording.      |
| `ArrayVisualizer`           | Draw and animate the array frames.                                       |
| `CodeExample`               | Display source text with optional pseudocode.                            |
| Topic components            | Keep the layout, headings, breadcrumbs, and sidebar consistent.          |

Keep `ArrayInput` **outside** the keyed window. `key={traceRun.id}` resets playback
and speed after a valid load without replacing the input or losing its focus.
Typing alone does not generate another recording. The `?raw` import displays the
actual implementation as text; it does not execute another copy of the algorithm.

Supply sidebar entries only for sections that exist. Breadcrumbs are still manual.
Change the lesson content, rather than repeating generic paragraphs under every
heading. Explain time and memory for the actual implementation, including an
input copy separately from the extra cost of saving trace snapshots.

## 6. Verify your own lesson

In `page.test.tsx`, import your page directly and render it inside `MemoryRouter`
from `react-router`. Direct component tests work even while `published` is false.
Use [Bubble Sort's page tests](../src/pages/algorithms/sorting/bubble-sort/page.test.tsx)
as examples. Exercise the integration with your algorithm: loading new values
replaces its recording, playback returns to the first step, and invalid input
keeps the previous recording until a valid correction. Check the accessible
`Array values` list instead of depending on visual cell positions in jsdom.

Add meaningful algorithm-specific assertions, such as a nonadjacent swap and the
final sorted result. You do not need to copy every test for the shared input,
hook, or playback window into each lesson. The testing guide explains
[what jsdom can and cannot check](testing.md#styling-and-browser-behavior).

Run these commands from the repository root:

```bash
npm run format
npm run check
```

`format` rewrites files using the project's formatting rules. `check` then runs
lint, formatting verification, every test, TypeScript checking, and the production
build. A draft page still needs to compile because the catalog eagerly imports it.

## 7. Preview, then publish

Start the dev server with `npm run dev`. This opens the app and updates it when
you save files. Temporarily set `published: true` to preview the generated URL.
No manual changes to `App.tsx`, the Algorithms directory, or the Sorting directory
are needed: the page catalog discovers the matching files.

Check all of the following:

- The new card appears in **both** `/algorithms` and `/algorithms/sorting`, and
  clicking it opens your lesson. Direct navigation and refresh work in development.
- Search finds its title and description; the difficulty filter includes it at
  the correct level. Curated homepage/navbar/recommendation links are separate;
  the catalog does not add those automatically.
- Load reversed values, duplicates, negatives, and the maximum 12 values. Step
  through comparisons and swaps, play to completion, seek, reset, and change speed.
  Reloading the same input starts a new recording; an invalid load keeps the old one.
- At desktop and mobile widths, the first and last cells are reachable, controls
  wrap, and the page does not scroll sideways. Long code lines scroll inside
  their own panel. Reduced-motion settings suppress the optional swap animation.
- Tab can reach the input, controls, code blocks, and disclosure. The sidebar
  anchors point at real sections, and heading targets clear the floating header.
- The example, practice answer, displayed source, and actual trace agree.

Once the trace works, set `hasLiveTrace: true` and check the directory badge and
purple header row. Keep unfinished work `published: false` before submitting a
draft PR. Publish only when the lesson is ready for learners and the checks pass.

Your contribution should need new algorithm, collector, metadata, page, and test
files, plus relevant docs. Shared infrastructure only needs changes if the new
algorithm requires behavior it does not yet support. Describe those changes in
the PR rather than working around the contract inside the lesson.
