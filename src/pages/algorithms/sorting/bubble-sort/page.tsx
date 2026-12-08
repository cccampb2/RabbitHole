import TopicLayout from "../../../../components/topics/TopicLayout";
import TopicHeader from "../../../../components/topics/TopicHeader";
import { metadata } from "./metadata";
import Breadcrumbs from "../../../../components/topics/Breadcrumbs";
import TraceWindow from "../../../../components/trace/TraceWindow";
import { createBubbleSortTrace } from "../../../../algorithms/sorting/bubble-sort/createBubbleSortTrace";
import ArrayVisualizer from "../../../../components/visualizations/ArrayVisualizer";
import ArrayInput from "../../../../components/trace/ArrayInput";
import { useArrayTrace } from "../../../../hooks/useArrayTrace";
import TopicBody from "../../../../components/topics/TopicBody";
import TopicSection from "../../../../components/topics/TopicSection";
import OnThisPage from "../../../../components/topics/OnThisPage";
import bubbleSortSource from "../../../../algorithms/sorting/bubble-sort/bubbleSort.ts?raw";
import CodeExample from "../../../../components/code/CodeExample";
import { LuBookOpen, LuClock, LuCheck } from "react-icons/lu";

const bubbleSortPseudocode = `Copy the input values
For each pass:
  Set swapped to false
  Check neighboring pairs in the unfinished part:
    If the left value is larger:
      Swap the pair
      Set swapped to true
  If no swaps happened:
    Stop
  Leave the last value out of the next pass
Return the sorted copy`;

export default function BubbleSort() {
  const { inputText, setInputText, inputError, traceRun, handleLoadNumbers } =
    useArrayTrace(createBubbleSortTrace, [4, 1, 3, 2]);

  return (
    <TopicLayout>
      <Breadcrumbs
        items={[
          { label: "RabbitNotation", to: "/" },
          { label: "Algorithms", to: "/algorithms" },
          { label: "Sorting", to: "/algorithms/sorting" },

          { label: "Bubble Sort" },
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
              { id: "overview", label: "The idea" },
              { id: "trace", label: "Interactive trace" },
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
          title="Compare neighbors, swap if needed."
          description="To sort from smallest to largest, compare neighboring values and swap them when the left value is larger. Repeat from left to right until no swaps are needed."
        />

        <section
          id="trace"
          aria-label="Interactive Bubble Sort trace"
          className="scroll-mt-28"
        >
          <ArrayInput
            value={inputText}
            error={inputError}
            onChange={setInputText}
            onSubmit={handleLoadNumbers}
          />

          <TraceWindow
            key={traceRun.id}
            title="Bubble Sort Trace"
            steps={traceRun.steps}
            renderStep={(step) => <ArrayVisualizer step={step} />}
          />
        </section>
        <TopicSection
          id="one-pass"
          eyebrow="Step by step"
          title="Follow the largest value to the end."
          description="A pass checks neighboring pairs from left to right. Start with [4, 1, 3, 2] and follow the first pass."
        >
          <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-text-secondary">
            <li>
              Swap 4 and 1: <code>[1, 4, 3, 2]</code>
            </li>
            <li>
              Swap 4 and 3: <code>[1, 3, 4, 2]</code>
            </li>
            <li>
              Swap 4 and 2: <code>[1, 3, 2, 4]</code>
            </li>
          </ol>

          <p className="mt-4 text-sm leading-relaxed text-text-secondary">
            The 4 is now in its final position. The next pass can leave it alone
            and work through the remaining values.
          </p>
        </TopicSection>
        <TopicSection
          id="code"
          eyebrow="Code"
          title="Turn those steps into code."
          description="Read the pseudocode first, then expand the TypeScript implementation used by this page."
        >
          <CodeExample
            pseudocode={bubbleSortPseudocode}
            source={bubbleSortSource}
            sourceDescription="The optional onStep calls record snapshots for the visualizer."
          />
        </TopicSection>
        <TopicSection
          id="complexity"
          eyebrow="Time and memory"
          title="How much work does it do?"
          description="Here, n means the number of values. These costs describe the sorting function without recording trace steps."
        >
          <dl className="space-y-5 text-sm leading-relaxed">
            <div>
              <dt className="font-medium text-text-primary">
                Already sorted: O(n) time
              </dt>
              <dd className="mt-1 text-text-secondary">
                One pass checks the neighboring pairs. With no swaps needed, the
                function stops early.
              </dd>
            </div>

            <div>
              <dt className="font-medium text-text-primary">
                Average and worst case: O(n²) time
              </dt>
              <dd className="mt-1 text-text-secondary">
                Many passes may be needed. As the list grows, the number of
                comparisons can grow roughly with the square of its size.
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
          title="Predict the first pass."
          description="Start with [3, 2, 1]. What will the array look like after one pass from left to right?"
        >
          <details className="rounded-md border border-border bg-panel">
            <summary className="cursor-pointer p-4 text-sm font-medium">
              Reveal the answer
            </summary>

            <div className="px-4 pb-4 pt-2">
              <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-text-secondary">
                <li>
                  Swap 3 and 2: <code>[2, 3, 1]</code>
                </li>
                <li>
                  Swap 3 and 1: <code>[2, 1, 3]</code>
                </li>
              </ol>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                The 3 is now in its final position. The 2 and 1 still need
                another pass.
              </p>
            </div>
          </details>
        </TopicSection>
      </TopicBody>
    </TopicLayout>
  );
}
