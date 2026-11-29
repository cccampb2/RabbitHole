import Container from "../layout/Container";
import { LuArrowUpRight, LuGitPullRequest } from "react-icons/lu";

export default function ContributionSection() {
  return (
    <section className="py-[95px] min-[801px]:py-[140px]">
      <Container>
        <div className="grid grid-cols-1 border border-[#292c34] bg-[#0d0f13] min-[801px]:min-h-[430px] min-[801px]:grid-cols-2">
          <div
            aria-hidden="true"
            className="relative grid min-h-[320px] place-items-center border-b border-[#292c34] min-[801px]:border-b-0 min-[801px]:border-r"
          >
            <div className="absolute left-1/2 top-1/2 size-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8b5cf633]" />

            <div className="absolute left-1/2 top-1/2 size-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8b5cf655]" />
            <div className="absolute left-1/2 top-1/2 h-[100px] w-[350px] max-w-[90%] -translate-x-1/2 -translate-y-1/2 -rotate-[25deg] rounded-[50%] border border-[#ffffff19]" />
            <LuGitPullRequest className="relative z-10 size-7 text-[#a78bfa]" />

            <span className="absolute bottom-7 left-[30px] text-[10px] uppercase tracking-[0.16em] text-[#656d79]">
              Open / Source
            </span>
          </div>
          <div className="self-center px-7 py-[42px] min-[801px]:px-[65px] min-[801px]:py-[70px]">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8e96a4]">
              Leave the trail brighter
            </div>
            <h2 className="mt-[14px] mb-[22px] text-[clamp(33px,4vw,52px)] font-medium leading-[0.98] tracking-[-0.065em]">
              Built in the open.
              <span className="block text-[#9da3ae]">Better together.</span>
            </h2>
            <p className="mb-7 max-w-[365px] text-[13px] leading-[1.65] text-[#858c98]">
              RabbitNotation is a community-driven learning library. Add an
              explanation, visualize a new idea, fix a rough edge, or make the
              experience more accessible for everyone coming after you.
            </p>
            <a
              href="https://github.com/cccampb2/RabbitHole"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-[9px] rounded-lg bg-[#d9ccff] px-[17px] text-xs font-semibold text-[#111016] transition duration-200 ease-[ease] hover:bg-white motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              Contribute on GitHub
              <LuArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
