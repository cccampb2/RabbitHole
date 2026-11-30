import { Link } from "react-router";

type BreadcrumbItem = {
  label: string;
  to?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-12 min-[801px]:mb-[72px]">
      <ol className="flex flex-wrap items-center gap-2.5 text-[11px] text-[#68707c]">
        {items.map((item, index) => {
          if (item.to) {
            return (
              <li className="flex items-center gap-2.5" key={item.label}>
                {index > 0 && <span aria-hidden="true">/</span>}
                <Link to={item.to} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            );
          } else {
            return (
              <li className="flex items-center gap-2.5" key={item.label}>
                {index > 0 && <span aria-hidden="true">/</span>}
                <span
                  aria-current="page"
                  className="font-medium text-[#c5c9d1]"
                >
                  {item.label}
                </span>
              </li>
            );
          }
        })}
      </ol>
    </nav>
  );
}
