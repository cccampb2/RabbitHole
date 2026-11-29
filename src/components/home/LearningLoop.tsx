import Container from "../layout/Container";
import SectionHeading from "./SectionHeading";
import LearningStep from "./LearningStep";
import { LuSparkles, LuPlay, LuLayers, LuNetwork } from "react-icons/lu";
const learningSteps = [
  {
    title: "Understand",
    description: "Build a clear mental model before writing a line of code.",
    number: "01",
    icon: <LuSparkles />,
  },
  {
    title: "Watch it execute",
    description:
      "Follow each decision, comparison, and state change in real time.",
    number: "02",
    icon: <LuPlay />,
  },
  {
    title: "Explore Complexity",
    description: "Connect the visual story to time, space, and trade-offs.",
    number: "03",
    icon: <LuLayers />,
  },
  {
    title: "Recognize the pattern",
    description: "Know when to reach for it in your own work.",
    number: "04",
    icon: <LuNetwork />,
  },
];
export default function LearningLoop() {
  return (
    <section className="bg-section border-y border-[#1b1e24] py-[95px] min-[801px]:pt-[125px] min-[801px]:pb-[135px]">
      <Container>
        <SectionHeading
          title="Make the invisible visible."
          eyebrow="The learning loop"
          description="Understanding compounds when you can see the why, not just memorize the how."
        />
        <div className="grid grid-cols-2 gap-y-[30px] min-[801px]:grid-cols-4 min-[801px]:gap-y-0">
          {learningSteps.map((step) => (
            <LearningStep
              key={step.number}
              title={step.title}
              description={step.description}
              number={step.number}
              icon={step.icon}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
