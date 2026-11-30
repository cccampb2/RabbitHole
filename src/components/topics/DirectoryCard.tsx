import { Link } from "react-router";
import { LuCheck } from "react-icons/lu";
import type { DirectoryItem } from "./directoryTypes";

export default function DirectoryCard(item: DirectoryItem) {
  const { title, description, to } = item;
  return (
    <Link
      to={to}
      className="flex min-h-[145px] flex-col gap-3 border border-[#2b2e36] bg-[#0d0f13] p-[17px] transition-[border-color,transform] duration-[180ms] ease-[ease] hover:border-[#665a83] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none min-[561px]:min-h-[175px]"
    >
      {item.kind === "algorithm" && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.08em] text-[#777f8c]">
          <span>{item.difficulty}</span>
          {item.hasLiveTrace && (
            <span className="inline-flex items-center gap-1 text-[#a99be5]">
              <LuCheck aria-hidden="true" className="size-3" />
              Live trace
            </span>
          )}
        </div>
      )}
      <h3 className="text-[17px] font-medium text-[#e4e6eb]">{title}</h3>
      <p className="text-[12px] leading-[1.55] text-[#858d99]">{description}</p>
      <span className="mt-auto pt-2 text-[12px] leading-[1.55] text-[#aaa1ca]">
        {item.kind === "algorithm" ? item.complexity : "Lessons and examples"}
      </span>
    </Link>
  );
}
