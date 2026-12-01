import TopicLayout from "../../../components/topics/TopicLayout";
import TopicHeader from "../../../components/topics/TopicHeader";
import Breadcrumbs from "../../../components/topics/Breadcrumbs";
import { publishedPages } from "../../../catalog/pageCatalog";
import { metadata } from "./metadata";
import TopicDirectory from "../../../components/topics/TopicDirectory";
import TopicBody from "../../../components/topics/TopicBody";
import OnThisPage from "../../../components/topics/OnThisPage";
import TopicSection from "../../../components/topics/TopicSection";

export default function SortingPage() {
  const sortingItems = publishedPages.filter((page) =>
    page.to.startsWith("/algorithms/sorting/"),
  );

  const pageSections = [
    { id: "topics", label: "Sorting algorithms" },
    { id: "overview", label: "What is sorting?" },
    { id: "why-sort", label: "Why sort?" },
  ];
  return (
    <TopicLayout>
      <Breadcrumbs
        items={[
          { label: "RabbitNotation", to: "/" },
          { label: "Algorithms", to: "/algorithms" },
          { label: "Sorting" },
        ]}
      />
      <TopicHeader
        eyebrow="Algorithms"
        title={metadata.title}
        description={metadata.description}
      />
      <TopicDirectory
        eyebrow="Explore this topic"
        heading="Choose a sorting algorithm"
        description="Explore different ways to put values in order, one step at a time."
        items={sortingItems}
      />
      <TopicBody sidebar={<OnThisPage sections={pageSections} />}>
        <TopicSection
          id="overview"
          eyebrow="Overview"
          title="What is sorting?"
          description="Sorting arranges values in a chosen order. You might put numbers from smallest to largest, names from A to Z, or scores from highest to lowest."
        >
          <dl className="mt-6 grid grid-cols-1 gap-4 border border-border bg-panel p-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-text-secondary">Before sorting</dt>
              <dd className="mt-2 font-mono text-lg">[4, 1, 3]</dd>
            </div>

            <div>
              <dt className="text-xs text-text-secondary">
                Smallest to largest
              </dt>
              <dd className="mt-2 font-mono text-lg">[1, 3, 4]</dd>
            </div>
          </dl>
        </TopicSection>
        <TopicSection
          id="why-sort"
          eyebrow="Why it matters"
          title="Why put values in order?"
          description="Order can make information easier to use. Sorting prices helps you compare options, sorting scores reveals a ranking, and sorting events by time helps you follow what happened."
        />
      </TopicBody>
    </TopicLayout>
  );
}
