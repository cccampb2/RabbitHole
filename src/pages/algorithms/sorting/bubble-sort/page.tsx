import TopicLayout from "../../../../components/topics/TopicLayout";
import TopicHeader from "../../../../components/topics/TopicHeader";
import { metadata } from "./metadata";
import Breadcrumbs from "../../../../components/topics/Breadcrumbs";

export default function BubbleSort() {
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
      />
    </TopicLayout>
  );
}
