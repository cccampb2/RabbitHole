import type { ReactNode } from "react";
import { Link } from "react-router";
import { LuArrowUpRight } from "react-icons/lu";

type CategoryCardProps = {
  title: string;
  description: string;
  eyebrow: string;
  to: string;
  icon: ReactNode;
  accentColor: string;
};

export default function CategoryCard({
  title,
  description,
  eyebrow,
  to,
  icon,
  accentColor,
}: CategoryCardProps) {
  return (
    <Link
      to={to}
      className="flex flex-col justify-between gap-[22px] min-h-[245px] border-border px-[15px] py-[18px]  min-[801px]:min-h-[266px] min-[801px]:px-5 min-[801px]:pt-6 min-[801px]:pb-5 transition duration-[250ms] ease-[ease] hover:bg-[#ffffff05] motion-safe:hover:-translate-y-1 motion-reduce:transition-none max-[801px]:odd:border-r
max-[801px]:nth-[n+3]:border-t
min-[801px]:border-r
min-[801px]:last:border-r-0"
    >
      <div className="flex justify-between">
        <div
          aria-hidden="true"
          style={{ color: accentColor }}
          className="grid size-[37px] place-items-center rounded-[9px] border border-[#ffffff18] text-[18px]"
        >
          {icon}
        </div>
        <LuArrowUpRight aria-hidden="true" className="size-4 text-[#525966]" />
      </div>
      <div>
        <div className="text-[#8e96a4] uppercase tracking-[0.16em] text-[10px] font-semibold">
          {eyebrow}
        </div>
        <h3 className="mt-[11px] mb-[9px] text-[18px] font-medium tracking-[-0.035em] max-[420px]:text-[16px]">
          {title}
        </h3>
        <p className="m-0 max-w-[205px] text-[12px] leading-[1.55] text-[#7f8691] max-[420px]:text-[11px]">
          {description}
        </p>
      </div>
      <span
        className="h-px w-[28px]"
        style={{ background: accentColor }}
      ></span>
    </Link>
  );
}
