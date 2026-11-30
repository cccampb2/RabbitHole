type PageSection = {
  id: string;
  label: string;
};

type OnThisPageProps = {
  sections: PageSection[];
};

export default function OnThisPage({ sections }: OnThisPageProps) {
  return (
    <aside className="hidden h-fit min-[801px]:sticky min-[801px]:top-[100px] min-[801px]:block">
      <nav aria-label="On this page">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8e96a4]">
          On This Page
        </p>
        <ul className="mt-[14px] flex flex-col gap-[14px]">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="text-[12px] text-[#747c88]
                hover:text-white"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-6 border-t border-border pt-[18px] text-[11px] leading-[1.6] text-[#626a76]">
        RabbitNotation is community maintained. We aim for clear explanations,
        helpful examples, and accurate information.
      </p>
    </aside>
  );
}
