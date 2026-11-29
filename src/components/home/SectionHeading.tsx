type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};
export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-[30px] min-[801px]:mb-10 min-[801px]:flex min-[801px]:items-end min-[801px]:justify-between min-[801px]:gap-8">
      <div>
        <div className="text-[#8e96a4] uppercase tracking-[0.16em] text-[10px] font-semibold">
          {eyebrow}
        </div>
        <h2 className="mt-3 text-[clamp(32px,4vw,51px)] font-medium leading-none tracking-[-0.06em]">
          {title}
        </h2>
      </div>
      <p className="mt-[18px] mb-[3px] max-w-[260px] text-[13px] leading-[1.6] text-[#808792] min-[801px]:mt-0">
        {description}
      </p>
    </div>
  );
}
