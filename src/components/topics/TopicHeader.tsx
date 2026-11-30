import type { ReactNode } from "react";

type TopicMetaItem = {
  label: string;
  icon: ReactNode;
  highlight?: boolean;
};

type TopicHeaderProps = {
  title: string;
  description: string;
  eyebrow?: string;
  metadata?: TopicMetaItem[];
};

export default function TopicHeader({
  title,
  description,
  eyebrow,
  metadata = [],
}: TopicHeaderProps) {
  return (
    <header className="flex flex-col gap-[18px] border-b border-border pb-[50px] min-[801px]:flex-row min-[801px]:justify-between min-[801px]:gap-10">
      <div className="min-w-0">
        {eyebrow && (
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8e96a4] flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-brand shadow-[0_0_12px_var(--color-brand)]"
            />
            {eyebrow}
          </div>
        )}
        <h1 className="mt-[18px] mb-[14px] text-[clamp(48px,7vw,92px)] font-medium leading-[0.94] tracking-[-0.075em]">
          {title}
        </h1>
        <p className="max-w-[510px] text-[17px] leading-[1.55] text-[#9298a4]">
          {description}
        </p>
      </div>
      {metadata.length > 0 && (
        <ul className="flex flex-wrap gap-[13px] text-xs text-[#949ba7] min-[801px]:shrink-0 min-[801px]:flex-col min-[801px]:items-start min-[801px]:pt-9">
          {metadata.map((item) => (
            <li
              className={`flex items-center gap-2 ${item.highlight ? "text-brand" : ""}`}
              key={item.label}
            >
              <span aria-hidden="true" className=" shrink-0 text-[15px]">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
