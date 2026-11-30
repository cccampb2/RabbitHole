import Breadcrumbs from "../components/topics/Breadcrumbs";
import TopicLayout from "../components/topics/TopicLayout";
import TopicHeader from "../components/topics/TopicHeader";
import { LuBookOpen, LuClock } from "react-icons/lu";
import TopicDirectory from "../components/topics/TopicDirectory";
import type { DirectoryItem } from "../components/topics/directoryTypes";
import TopicBody from "../components/topics/TopicBody";
import OnThisPage from "../components/topics/OnThisPage";
import { Link } from "react-router";
import TopicSection from "../components/topics/TopicSection";

const algorithmDirectoryItems: DirectoryItem[] = [
  {
    kind: "topic",
    title: "Sorting",
    description:
      "Put values in order, such as arranging numbers from smallest to largest.",
    to: "/algorithms/sorting",
  },
  {
    kind: "topic",
    title: "Searching",
    description:
      "Find an item, such as a name in a list or a number in an array.",
    to: "/algorithms/searching",
  },
  {
    kind: "topic",
    title: "Graph Algorithms",
    description:
      "Explore connections, such as roads between cities or friendships between people.",
    to: "/algorithms/graph-algorithms",
  },
  {
    kind: "topic",
    title: "Pathfinding",
    description:
      "Find a route through connected places, such as a maze or a map.",
    to: "/algorithms/pathfinding",
  },
  {
    kind: "topic",
    title: "Dynamic Programming",
    description:
      "Solve a larger problem by saving and reusing answers to smaller problems.",
    to: "/algorithms/dynamic-programming",
  },
  {
    kind: "topic",
    title: "Recursion",
    description:
      "Solve a problem by working on smaller versions of the same problem.",
    to: "/algorithms/recursion",
  },
  {
    kind: "algorithm",
    title: "Bubble Sort",
    description:
      "Compare neighboring values and swap them until the array is in order.",
    to: "/algorithms/sorting/bubble-sort",
    difficulty: "Beginner",
    hasLiveTrace: false,
    complexity: "O(n²) average and worst",
  },
  {
    kind: "algorithm",
    title: "Selection Sort",
    description:
      "Find the smallest remaining value and move it into the next position.",
    to: "/algorithms/sorting/selection-sort",
    difficulty: "Beginner",
    hasLiveTrace: false,
    complexity: "O(n²) average and worst",
  },
  {
    kind: "algorithm",
    title: "Insertion Sort",
    description:
      "Build a sorted section by inserting each new value where it belongs.",
    to: "/algorithms/sorting/insertion-sort",
    difficulty: "Beginner",
    hasLiveTrace: false,
    complexity: "O(n²) average and worst",
  },
  {
    kind: "algorithm",
    title: "Linear Search",
    description:
      "Check values one at a time until you find a match or reach the end.",
    to: "/algorithms/searching/linear-search",
    difficulty: "Beginner",
    hasLiveTrace: false,
    complexity: "O(n) worst case",
  },
  {
    kind: "algorithm",
    title: "Binary Search",
    description:
      "Find a value in a sorted array by repeatedly cutting the search area in half.",
    to: "/algorithms/searching/binary-search",
    difficulty: "Beginner",
    hasLiveTrace: false,
    complexity: "O(log n) worst case",
  },
];

const pageSections = [
  { id: "topics", label: "Browse topics" },
  { id: "overview", label: "What is an algorithm?" },
  { id: "start-here", label: "Where to start" },
];

export default function AlgorithmsPage() {
  return (
    <TopicLayout>
      <Breadcrumbs
        items={[{ label: "RabbitNotation", to: "/" }, { label: "Algorithms" }]}
      />
      <TopicHeader
        title="Algorithms"
        description="Learn how computers solve problems, one step at a time."
        metadata={[
          {
            label: "All levels",
            icon: <LuBookOpen />,
          },
          {
            label: "Self-paced",
            icon: <LuClock />,
          },
        ]}
      />
      <TopicDirectory
        heading="Explore algorithms"
        description="Choose a topic to learn what it does, how it works, and when to use it."
        items={algorithmDirectoryItems}
        eyebrow="Explore this subject"
      />
      <TopicBody sidebar={<OnThisPage sections={pageSections} />}>
        <TopicSection
          id={"overview"}
          eyebrow={"overview"}
          title={"What is an algorithm?"}
          description={`An algorithm is a set of steps for solving a problem. Finding a name
            in a contact list, putting scores in order, and choosing a route on
            a map are all problems that algorithms can help solve.`}
        />
        <TopicSection
          id={"start-here"}
          eyebrow={"Recommended Lessons"}
          title={"New to algorithms? Start here."}
        >
          <ol className="mt-6 grid grid-cols-1 border border-border min-[651px]:grid-cols-3">
            <li className="flex flex-col gap-2.5 border-b border-border px-[17px] py-5 last:border-b-0 min-[651px]:border-b-0 min-[651px]:border-r min-[651px]:last:border-r-0">
              <span
                aria-hidden="true"
                className="font-mono text-[11px] text-[#9e8bd1]"
              >
                01
              </span>
              <Link
                to="/algorithms/searching/linear-search"
                className="text-[14px] font-medium text-[#e4e6eb] hover:text-brand"
              >
                Linear Search
              </Link>
              <p className="text-[12px] leading-[1.6] text-[#858d99]">
                Follow a loop as it checks one value at a time.
              </p>
            </li>
            <li className="flex flex-col gap-2.5 border-b border-border px-[17px] py-5 last:border-b-0 min-[651px]:border-b-0 min-[651px]:border-r min-[651px]:last:border-r-0">
              <span
                aria-hidden="true"
                className="font-mono text-[11px] text-[#9e8bd1]"
              >
                02
              </span>
              <Link
                to="/algorithms/searching/binary-search"
                className="text-[14px] font-medium text-[#e4e6eb] hover:text-brand"
              >
                Binary Search
              </Link>
              <p className="text-[12px] leading-[1.6] text-[#858d99]">
                Learn how a sorted array lets you rule out half the remaining
                values each step.
              </p>
            </li>
            <li className="flex flex-col gap-2.5 border-b border-border px-[17px] py-5 last:border-b-0 min-[651px]:border-b-0 min-[651px]:border-r min-[651px]:last:border-r-0">
              <span
                aria-hidden="true"
                className="font-mono text-[11px] text-[#9e8bd1]"
              >
                03
              </span>
              <Link
                to="/algorithms/sorting/bubble-sort"
                className="text-[14px] font-medium text-[#e4e6eb] hover:text-brand"
              >
                Bubble Sort
              </Link>
              <p className="text-[12px] leading-[1.6] text-[#858d99]">
                Watch neighboring values swap as an array moves into order.
              </p>
            </li>
          </ol>
        </TopicSection>
      </TopicBody>
    </TopicLayout>
  );
}
