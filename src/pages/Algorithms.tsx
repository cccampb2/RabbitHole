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
import { publishedPages } from "../catalog/pageCatalog";

const algorithmDirectoryItems: DirectoryItem[] = publishedPages.filter((page) =>
  page.to.startsWith("/algorithms/"),
);

const recommendedLessons = [
  {
    to: "/algorithms/searching/linear-search",
    description: "Follow a loop as it checks one value at a time.",
  },
  {
    to: "/algorithms/sorting/bubble-sort",
    description: "Compare neighboring values to put an array in order.",
  },
  {
    to: "/algorithms/searching/binary-search",
    description:
      "Find a value in a sorted array by checking the middle and narrowing the search by half each time.",
  },
];

const availableLessons = recommendedLessons.flatMap((lesson) => {
  const page = publishedPages.find((page) => page.to === lesson.to);

  return page ? [{ ...lesson, title: page.title }] : [];
});

const pageSections = [
  { id: "topics", label: "Browse topics" },
  { id: "overview", label: "What is an algorithm?" },
  ...(availableLessons.length > 0
    ? [{ id: "start-here", label: "Where to start" }]
    : []),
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
        {availableLessons.length > 0 && (
          <TopicSection
            id={"start-here"}
            eyebrow={"Recommended Lessons"}
            title={"New to algorithms? Start here."}
          >
            <ol className="mt-6 grid grid-cols-1 gap-2 min-[651px]:grid-cols-3">
              {availableLessons.map((lesson, index) => (
                <li
                  key={lesson.to}
                  className="flex flex-col gap-2.5 border border-border px-[17px] py-5"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-[11px] text-[#9e8bd1]"
                  >
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <Link
                    to={lesson.to}
                    className="text-[14px] font-medium text-[#e4e6eb] hover:text-brand"
                  >
                    {lesson.title}
                  </Link>
                  <p className="text-[12px] leading-[1.6] text-[#858d99]">
                    {lesson.description}
                  </p>
                </li>
              ))}
            </ol>
          </TopicSection>
        )}
      </TopicBody>
    </TopicLayout>
  );
}
