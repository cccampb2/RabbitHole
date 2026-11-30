import type { ReactNode } from "react";
import Container from "../layout/Container";

type TopicLayoutProps = {
  children: ReactNode;
};
export default function TopicLayout({ children }: TopicLayoutProps) {
  return (
    <div className="pt-[105px] pb-[90px] min-[801px]:pt-[130px]">
      <Container>{children}</Container>
    </div>
  );
}
