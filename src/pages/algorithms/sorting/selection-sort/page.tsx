import Breadcrumbs from "../../../../components/topics/Breadcrumbs";
import TopicHeader from "../../../../components/topics/TopicHeader";
import TopicLayout from "../../../../components/topics/TopicLayout";
import { metadata } from "./metadata";
import { useArrayTrace } from "../../../../hooks/useArrayTrace";
import { createSelectionSortTrace } from "../../../../algorithms/sorting/selection-sort/createSelectionSortTrace";
import TraceWindow from "../../../../components/trace/TraceWindow";
import ArrayVisualizer from "../../../../components/visualizations/ArrayVisualizer";
import ArrayInput from "../../../../components/trace/ArrayInput";
import TopicBody from "../../../../components/topics/TopicBody";
import OnThisPage from "../../../../components/topics/OnThisPage";
import TopicSection from "../../../../components/topics/TopicSection";
import CodeExample from "../../../../components/code/CodeExample";
import selectionSortSource from "../../../../algorithms/sorting/selection-sort/selectionSort.ts?raw";
import { LuBookOpen, LuClock, LuCheck } from "react-icons/lu";

const selectionSortPsuedoCode = `Copy the input values
For each position except the last:
  Remember this position as the smallest so far
  Check each position after it:
    If its value is smaller than the smallest so far:
      Remember its position instead
  If the smallest value is at a different position:
    Swap it into the position we are filling
Return the sorted copy`;

export default function SelectionSortPage() {
  const { traceRun, inputError, inputText, handleLoadNumbers, setInputText } =
    useArrayTrace(createSelectionSortTrace, [4, 1, 3, 2]);

  return (
    <TopicLayout>
      <Breadcrumbs
        items={[
          { label: "RabbitNotation", to: "/" },
          { label: "Algorithms", to: "/algorithms" },
          { label: "Sorting", to: "/algorithms/sorting" },
          { label: `${metadata.title}` },
        ]}
      />
      <TopicHeader
        eyebrow="Algorithms"
        title={metadata.title}
        description={metadata.description}
        metadata={[
          {
            label: metadata.difficulty,
            icon: <LuBookOpen />,
          },
          {
            label: metadata.complexity,
            icon: <LuClock />,
          },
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
              { id: "overview", label: "Overview" },
              { id: "trace", label: "Interactive Trace" },
              { id: "one-pass", label: "One Pass" },
              { id: "code", label: "Code" },
              { id: "complexity", label: "Time and Memory" },
              { id: "practice", label: "Practice" },
            ]}
          />
        }
      >
        <TopicSection
          id="overview"
          eyebrow="The idea"
          title="Search first, then swap if needed"
          description="Start at the next position that needs sorting. Search the remaining values, remembering where the smallest one is. After checking them all, swap that value into the position you’re filling. If it’s already there, leave it alone."
        />
        <section id="trace" className="min-w-0 scroll-mt-28">
          <ArrayInput
            value={inputText}
            error={inputError}
            onChange={setInputText}
            onSubmit={handleLoadNumbers}
          />
          <TraceWindow
            title={"Selection Sort Trace"}
            steps={traceRun.steps}
            key={traceRun.id}
            renderStep={(step) => <ArrayVisualizer step={step} />}
          />
        </section>
        <TopicSection
          id="one-pass"
          eyebrow="Step by Step"
          title="Follow the smallest value"
          description="A pass checks for the smallest value from left to right. Start with [4, 1, 3, 2] and follow the first pass."
        >
          <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-text-secondary">
            <li>
              Compare 4 and 1; remember 1: <code>[4, 1, 3, 2]</code>
            </li>
            <li>
              Compare 3 and 1; keep 1: <code>[4, 1, 3, 2]</code>
            </li>
            <li>
              Compare 2 and 1; keep 1: <code>[4, 1, 3, 2]</code>
            </li>
            <li>
              Swap 4 and 1: <code>[1, 4, 3, 2]</code>
            </li>
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">
            The 1 is now in its final position. The next pass can leave it alone
            and work through the remaining values.
          </p>
        </TopicSection>
        <TopicSection
          id="code"
          eyebrow="Code"
          title="See the search in code"
          description="Read the pseudocode first, then expand the TypeScript implementation used by this page."
        >
          <CodeExample
            pseudocode={selectionSortPsuedoCode}
            source={selectionSortSource}
            sourceDescription="The optional onStep calls record snapshots for the visualizer."
          />
        </TopicSection>
        <TopicSection
          id="complexity"
          eyebrow="Time and Memory"
          title="Lots of comparisons, fewer swaps"
          description="Here, n is the number of values. These costs describe the sorting function itself, without recording or storing trace snapshots."
        >
          <dl className="space-y-5 text-sm leading-relaxed">
            <div>
              <dt className="font-medium text-text-primary">
                Comparisons: O(n²)
              </dt>
              <dd className="mt-1 text-text-secondary">
                Each pass searches all the remaining values to find the
                smallest. This work still happens when the input is already
                sorted.
              </dd>
            </div>

            <div>
              <dt className="font-medium text-text-primary">
                Swaps: at most n − 1
              </dt>
              <dd className="mt-1 text-text-secondary">
                Each pass makes at most one swap. If the smallest value is
                already in the position we’re filling, no swap is needed.
              </dd>
            </div>

            <div>
              <dt className="font-medium text-text-primary">
                Our implementation: O(n) extra memory
              </dt>
              <dd className="mt-1 text-text-secondary">
                We sort a copy of the array so the original stays unchanged.
                That copy needs space for n values.
              </dd>
            </div>
          </dl>

          <p className="mt-5 text-sm leading-relaxed text-text-secondary">
            The visualizer also saves an array snapshot for each recorded step.
            Those snapshots add work and memory beyond the sorting costs above.
          </p>
        </TopicSection>
        <TopicSection
          id="practice"
          eyebrow="Try it yourself"
          title="Predict the first swap"
          description="Start with [2, 3, 1]. Which values will be swapped, and what will the array look like afterward?"
        >
          <details className="rounded-md border border-border bg-panel">
            <summary className="cursor-pointer p-4 text-sm font-medium">
              Reveal the answer
            </summary>

            <div className="px-4 pb-4 pt-2">
              <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-text-secondary">
                <li>
                  Swap 1 and 2: <code>[1, 3, 2]</code>
                </li>
              </ol>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                The 1 is now finished; The 2 and 3 still need another pass.
              </p>
            </div>
          </details>
        </TopicSection>
      </TopicBody>
    </TopicLayout>
  );
}
