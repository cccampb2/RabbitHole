import { Link } from "react-router";
import Container from "../components/layout/Container";
import { LuArrowLeft, LuArrowUpRight } from "react-icons/lu";
import NotFoundIllustration from "../components/not-found/NotFoundIllustration";

export default function NotFoundPage() {
  return (
    <div className="pt-[140px] pb-10 min-[801px]:pt-[160px]">
      <Container>
        <section className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <NotFoundIllustration />
          <p className="text-[clamp(88px,14vw,160px)] font-medium leading-none tracking-[-0.08em] text-brand">
            404
          </p>
          <h1 className="mt-3 text-[clamp(32px,4vw,48px)] font-medium leading-[1.05] tracking-[-0.05em]">
            Page not found
          </h1>
          <p className="mt-4 max-w-[440px] text-[15px] leading-[1.7] text-text-secondary">
            The link may be outdated, or the address may be mistyped. Let’s get
            you back on track.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to={"/"}
              className="inline-flex min-h-11 items-center gap-[9px] rounded-lg bg-[#d9ccff] px-[17px] text-xs font-semibold text-[#111016] transition duration-200 hover:bg-white motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              <LuArrowLeft aria-hidden="true" className="size-4" />
              Go Home
            </Link>
            <Link
              to={"/algorithms"}
              className="inline-flex min-h-11 items-center gap-[9px] rounded-lg border border-[#30333a] bg-[#ffffff03] px-[17px] text-xs font-semibold text-[#c3c6cd] transition duration-200 hover:border-[#5c6270] hover:bg-[#ffffff08] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              Explore Topics
              <LuArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
