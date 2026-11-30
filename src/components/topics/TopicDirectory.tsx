import { useState } from "react";
import DirectoryCard from "./DirectoryCard";
import type { DirectoryItem } from "./directoryTypes";
import { LuSearch } from "react-icons/lu";

type TopicDirectoryProps = {
  heading: string;
  description: string;
  items: DirectoryItem[];
  eyebrow?: string;
};

export default function TopicDirectory({
  heading,
  description,
  items,
  eyebrow,
}: TopicDirectoryProps) {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery);

    const matchesDifficulty =
      difficulty === "all" ||
      (item.kind === "algorithm" && item.difficulty === difficulty);

    return matchesDifficulty && matchesSearch;
  });

  return (
    <section
      id="topics"
      className="scroll-mt-28 border-b border-border py-[52px]"
    >
      {eyebrow && (
        <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8e96a4]">
          {eyebrow}
        </div>
      )}
      <h2 className="my-3 text-[clamp(30px,4vw,50px)] font-medium tracking-[-0.06em]">
        {heading}
      </h2>

      <p className="max-w-[640px] text-[14px] leading-[1.7] text-[#9298a4]">
        {description}
      </p>
      <div className="mt-[22px] flex flex-wrap items-center gap-2.5">
        <label className="flex h-10 min-w-[190px] flex-1 items-center gap-2 rounded-md border border-[#30343d] bg-[#0d0f13] px-[11px] text-[#8c94a1] focus-within:border-brand">
          <span className="sr-only">Search topics</span>
          <LuSearch aria-hidden="true" className="size-[15px] shrink-0" />
          <input
            type="search"
            placeholder="Find a topic…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 w-full border-0 bg-transparent text-xs text-[#e2e4ea] placeholder:text-[#69717e] focus-visible:outline-none"
          />
        </label>
        <label className="flex h-10 items-center gap-2 rounded-md border border-[#30343d] bg-[#0d0f13] focus-within:border-brand">
          <span className="sr-only">Filter algorithms by difficulty</span>
          <select
            value={difficulty}
            onChange={(event) => setDifficulty(event.target.value)}
            className="min-w-0 border-0 bg-transparent text-xs text-[#e2e4ea] focus-visible:outline-none h-full w-full px-[11px]"
          >
            <option value="all" className="bg-[#101217]">
              All Levels
            </option>
            <option value="Beginner" className="bg-[#101217]">
              Beginner
            </option>
            <option value="Intermediate" className="bg-[#101217]">
              Intermediate
            </option>
            <option value="Advanced" className="bg-[#101217]">
              Advanced
            </option>
          </select>
        </label>
        <span aria-live="polite" className="ml-auto text-[11px] text-[#79818e]">
          {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "result" : "results"}
        </span>
      </div>
      <div className="mt-[26px] grid grid-cols-1 gap-2.5 min-[561px]:grid-cols-2 min-[901px]:grid-cols-3">
        {filteredItems.length === 0 && (
          <p className="col-span-full border border-dashed border-[#343944] p-[22px] text-[13px] text-[#8c94a1]">
            No matching results. Try a different search or difficulty.
          </p>
        )}
        {filteredItems.map((item) => (
          <DirectoryCard key={item.to} {...item} />
        ))}
      </div>
    </section>
  );
}
