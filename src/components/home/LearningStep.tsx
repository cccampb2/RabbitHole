import type { ReactNode } from "react";

type LearningStepProps = {
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
};

export default function LearningStep({
  title,
  number,
  icon,
  description,
}: LearningStepProps) {
  return (
    <div className="min-h-[170px] px-4 border-l border-border last:border-r max-[801px]:nth-2:border-r min-[801px]:min-h-[180px] min-[801px]:px-6">
      <span className="text-[10px] tracking-[0.12em] text-[#606874]">
        {number}
      </span>
      <div
        aria-hidden="true"
        className="mt-[27px] mb-[15px] text-[18px] text-brand"
      >
        {icon}
      </div>
      <h3 className="mb-2 text-[15px] font-medium">{title}</h3>
      <p className="max-w-[170px] text-[12px] leading-[1.55] text-[#747c87]">
        {description}
      </p>
    </div>
  );
}
