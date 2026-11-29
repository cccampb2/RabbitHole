export default function HeroIllustration() {
  const ringSizes = [106, 178, 252, 330, 410, 490];

  return (
    <div
      aria-hidden="true"
      className="relative h-[500px] overflow-hidden bg-[radial-gradient(#171221_0%,#0c0d10_44%,#0000_74%)] max-[800px]:h-[410px] after:content-[''] after:absolute after:inset-0 after:z-1 after:pointer-events-none after:bg-[radial-gradient(circle,#0000_0_14%,#08090b1c_42%,#08090b_77%)]"
    >
      <div className="w-[260px] h-[105px] -rotate-[25deg] absolute left-1/2 top-1/2 z-2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#ffffff36]"></div>

      {ringSizes.map((size, index) => (
        <div
          key={size}
          style={{ width: size, height: size, opacity: `${100 - index * 15}%` }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className="size-full rounded-full border border-[#8f72ff88] shadow-hero-ring motion-safe:animate-hero-ring"
            style={{ animationDelay: `${index * 0.3}s` }}
          ></div>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 z-2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#ffffff36] w-[390px] h-[145px] rotate-[50deg]"></div>
      <div className="absolute left-1/2 top-1/2 z-2 grid size-[54px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#b8a6ff] bg-[#11101a] font-[Georgia] text-[13px] font-semibold text-[#c9bcff] shadow-[0_0_30px_#8b5cf655]">
        RN
      </div>
      <span className="absolute z-3 text-[9px] uppercase tracking-[0.15em] max-[420px]:text-[8px] top-[22%] right-[12%] text-[#686f7d] max-[420px]:right-[3%]">
        {`Depth // 00.0${ringSizes.length}`}
      </span>
      <span className="absolute z-3 text-[9px] uppercase tracking-[0.15em] max-[420px]:text-[8px] bottom-[18%] left-[8%] text-brand">
        Keep Going &rarr;
      </span>
    </div>
  );
}
