import type { ReactNode } from "react";

type TopicSectionProps = {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
  children?: ReactNode;
};

export default function TopicSection({
  id,
  title,
  eyebrow,
  description,
  children,
}: TopicSectionProps) {
  return (
    <section id={id} className="min-w-0 scroll-mt-28">
      {eyebrow && (
        <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8e96a4]">
          {eyebrow}
        </div>
      )}
      <h2 className="mt-3 mb-[22px] text-[clamp(30px,4vw,50px)] font-medium leading-none tracking-[-0.06em]">
        {title}
      </h2>
      {description && (
        <p className="mb-[15px] max-w-[690px] text-[15px] leading-[1.75] text-[#979eaa]">
          {description}
        </p>
      )}
      {children}
    </section>
  );
}
