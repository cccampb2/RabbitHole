import { Link } from "react-router";
import Container from "./Container";
import Wordmark from "../ui/Wordmark";
import { LuArrowUpRight } from "react-icons/lu";

const footerLinks = [
  { label: "Algorithms", to: "/algorithms" },
  { label: "Data Structures", to: "/data-structures" },
  { label: "Patterns", to: "/patterns" },
  { label: "Concepts", to: "/concepts" },
];

export default function SiteFooter() {
  return (
    <footer>
      <Container>
        <div className="grid grid-cols-1 gap-[38px] border-t border-[#1f2229] pt-8 pb-[26px] min-[801px]:grid-cols-2 min-[801px]:pt-[42px]">
          <div>
            <Link
              to="/"
              className="inline-block text-[14px] font-semibold tracking-[-0.04em]"
            >
              <Wordmark />
            </Link>

            <p className="mt-[14px] max-w-[180px] text-[11px] leading-[1.5] text-[#737b88]">
              A deeper way to understand computer science.
            </p>
          </div>
          <nav
            aria-label="footer"
            className="flex flex-wrap items-start gap-[13px] text-[11px] text-[#858c97] min-[801px]:justify-end min-[801px]:gap-5"
          >
            {footerLinks.map((link) => (
              <Link className="hover:text-white" to={link.to} key={link.to}>
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/cccampb2/RabbitHole"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              GitHub <LuArrowUpRight aria-hidden="true" className="size-3" />
            </a>
          </nav>
          <div className="col-span-full flex flex-wrap justify-between gap-3 border-t border-[#1b1e24] pt-5 text-[10px] text-[#4f5662]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>RabbitNotation is open source.</span>
              <Link
                to="/credits"
                className="text-text-secondary hover:text-white"
              >
                Credits
              </Link>
            </div>
            <span>© {new Date().getFullYear()} RabbitNotation</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
