import CategoryCard from "./CategoryCard";
import { LuBoxes, LuBraces, LuGitBranch, LuScanSearch } from "react-icons/lu";
import SectionHeading from "./SectionHeading";

const categoryCards = [
  {
    title: "Algorithms",
    description:
      "Trace the ideas that make software move. From sorting to dynamic programming.",
    eyebrow: "01 // Explore",
    to: "/algorithms",
    icon: <LuGitBranch />,
    color: "var(--color-brand)",
  },
  {
    title: "Data Structures",
    description:
      "See how information takes shape, and why the right structure changes everything.",
    eyebrow: "02 // Build intuition",
    to: "/data-structures",
    icon: <LuBoxes />,
    color: "var(--color-accent-secondary)",
  },
  {
    title: "Problem-solving patterns",
    description:
      "Recognize the reusable patterns hiding inside your hardest problems.",
    eyebrow: "03 // Solve better",
    to: "/patterns",
    icon: <LuBraces />,
    color: "#f4c06c",
  },
  {
    title: "Core concepts",
    description:
      "Build a durable mental model for complexity, recursion, and performance.",
    eyebrow: "04 // Go deeper",
    to: "/concepts",
    icon: <LuScanSearch />,
    color: "#e99aa9",
  },
];

export default function ExploreSection() {
  return (
    <section
      id="explore"
      className="scroll-mt-10 py-[95px] min-[801px]:pt-[140px] min-[801px]:pb-[155px]"
    >
      <SectionHeading
        title="Find your way in."
        eyebrow="A map into the rabbit hole"
        description="Start with a question. Leave with a deeper intuition"
      />

      <div className="grid grid-cols-2 border border-border min-[801px]:grid-cols-4">
        {categoryCards.map((card) => (
          <CategoryCard
            key={card.to}
            title={card.title}
            description={card.description}
            eyebrow={card.eyebrow}
            to={card.to}
            icon={card.icon}
            accentColor={card.color}
          />
        ))}
      </div>
    </section>
  );
}
