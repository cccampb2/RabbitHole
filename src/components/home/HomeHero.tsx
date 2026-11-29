import { LuArrowDownRight, LuArrowUpRight } from "react-icons/lu";
import HeroIllustration from "./HeroIllustration";

export default function HomeHero() {
  return (
    <section className="relative flex flex-col gap-3 min-[801px]:flex-row min-[801px]:items-center min-[801px]:gap-12">
      <div className="flex-1 min-w-0">
        {" "}
        <div className="mb-[25px] flex items-center gap-2 text-[#8e96a4] uppercase tracking-[0.16em] text-[10px] font-semibold">
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-brand shadow-[0_0_12px_var(--color-brand)]"
          />
          Open-source computer science
        </div>
        <h1 className="m-0 max-w-[620px] text-[clamp(48px,6.2vw,84px)] font-medium leading-[0.94] tracking-[-0.075em] max-[420px]:text-[47px]">
          Go deeper.
          <span className="block text-[#9da3ae]">Understand everything.</span>
        </h1>
        <p className="max-w-[400px] mt-7 mb-[31px] text-[16px] leading-[1.65] text-[#9298a4] max-[800px]:text-[15px]">
          Follow the rabbit hole into algorithms, data structures, and the logic
          behind great software.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a
            href="#explore"
            className="transition duration-200 ease-[ease] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none bg-[#d9ccff] text-[#111016] hover:bg-white inline-flex items-center gap-[9px] min-h-11 rounded-lg py-0 px-[17px] text-xs font-semibold"
          >
            Start Exploring{" "}
            <LuArrowDownRight aria-hidden="true" className="size-4" />
          </a>
          <a
            href="https://github.com/cccampb2/RabbitHole"
            target="_blank"
            rel="noopener noreferrer"
            className="transition duration-200 ease-[ease] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none border border-[#30333a] bg-[#ffffff03] text-[#c3c6cd] hover:bg-[#ffffff08] hover:border-[#5c6270] inline-flex items-center gap-[9px] min-h-11 rounded-lg py-0 px-[17px] text-xs font-semibold"
          >
            Contribute on GitHub{" "}
            <LuArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
        <div className="mt-[52px] flex items-center gap-[9px] text-[10px] text-[#555d69] max-[800px]:mt-[35px]">
          <span>Built for the curious</span>
          <span
            aria-hidden="true"
            className="h-px w-[31px] shrink-0 bg-[#383c45]"
          ></span>
          <span>Made by the community</span>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <HeroIllustration />
      </div>
    </section>
  );
}
