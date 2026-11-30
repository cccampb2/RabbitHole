import type { ReactNode } from "react";

type TopicBodyProps = {
  children: ReactNode;
  sidebar: ReactNode;
};

export default function TopicBody({ children, sidebar }: TopicBodyProps) {
  return (
    <div className="grid grid-cols-1 gap-20 pt-[42px] min-[801px]:grid-cols-[minmax(0,1fr)_220px] min-[801px]:pt-[62px]">
      <article className="grid min-w-0 gap-[72px]">{children}</article>
      {sidebar}
    </div>
  );
}
