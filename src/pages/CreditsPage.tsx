import { useEffect } from "react";
import Breadcrumbs from "../components/topics/Breadcrumbs";
import TopicHeader from "../components/topics/TopicHeader";
import TopicLayout from "../components/topics/TopicLayout";

const iconCredits = [
  {
    id: "lucide",
    name: "Lucide",
    author: "Lucide Icons and Contributors",
    authorUrl: "https://lucide.dev/",
    description: "Interface icons used throughout RabbitNotation.",
    source: "Lucide icons",
    sourceUrl: "https://lucide.dev/icons/",
    license: "ISC",
    licenseUrl: "https://lucide.dev/license",
  },
  {
    id: "feather",
    name: "Feather",
    author: "Cole Bemis",
    authorUrl: "https://github.com/colebemis",
    description:
      "Some of our Lucide icons were originally created for the Feather project.",
    source: "Feather icons",
    sourceUrl: "https://feathericons.com/",
    license: "MIT",
    licenseUrl: "https://github.com/feathericons/feather/blob/main/LICENSE",
  },
  {
    id: "font-awesome",
    name: "Font Awesome Free",
    author: "Fonticons, Inc.",
    authorUrl: "https://fontawesome.com/",
    description: "The GitHub icon that identifies links to our repository.",
    source: "GitHub icon",
    sourceUrl:
      "https://github.com/FortAwesome/Font-Awesome/blob/5.x/svgs/brands/github.svg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    id: "game-icons",
    name: "Game Icons",
    author: "Delapouite",
    authorUrl: "https://delapouite.com/",
    description: "Hamburger menu, the icon used to open our mobile navigation.",
    source: "Hamburger menu",
    sourceUrl: "https://game-icons.net/1x1/delapouite/hamburger-menu.html",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  {
    id: "line-awesome",
    name: "Line Awesome",
    author: "Icons8",
    authorUrl: "https://icons8.com/line-awesome",
    description: "The long arrow used in our navigation dropdown links.",
    source: "Line Awesome icons",
    sourceUrl: "https://github.com/icons8/line-awesome",
    license: "MIT",
    licenseUrl: "https://github.com/icons8/line-awesome/blob/master/LICENSE.md",
  },
  {
    id: "react-icons",
    name: "React Icons",
    author: "kamijin_fanta and contributors",
    authorUrl: "https://github.com/react-icons/react-icons",
    description:
      "The library that provides these icon sets as React components.",
    source: "React Icons project",
    sourceUrl: "https://react-icons.github.io/react-icons/",
    license: "MIT",
    licenseUrl:
      "https://github.com/react-icons/react-icons/blob/master/LICENSE",
  },
];

const creditLinkClasses =
  "text-brand underline decoration-brand/40 underline-offset-4 hover:text-white";

export default function CreditsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <TopicLayout>
      <Breadcrumbs
        items={[{ label: "RabbitNotation", to: "/" }, { label: "Credits" }]}
      />
      <TopicHeader
        eyebrow="Acknowledgments"
        title="Credits"
        description="The people and open-source projects behind the icons you see here."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {iconCredits.map((credit) => (
          <article
            key={credit.id}
            aria-labelledby={`${credit.id}-title`}
            className="flex min-w-0 flex-col rounded-lg border border-border bg-panel p-5 sm:p-6"
          >
            <h2
              id={`${credit.id}-title`}
              className="text-xl font-medium tracking-tight"
            >
              {credit.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              By{" "}
              <a href={credit.authorUrl} className={creditLinkClasses}>
                {credit.author}
              </a>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              {credit.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-5 text-sm">
              <a href={credit.sourceUrl} className={creditLinkClasses}>
                {credit.source}
              </a>
              <a href={credit.licenseUrl} className={creditLinkClasses}>
                {credit.license}
              </a>
            </div>
          </article>
        ))}
      </div>

      <section
        aria-labelledby="icon-use-title"
        className="mt-10 max-w-[760px] text-sm leading-relaxed text-text-secondary"
      >
        <h2
          id="icon-use-title"
          className="text-xl font-medium tracking-tight text-text-primary"
        >
          How we use these icons
        </h2>
        <p className="mt-4">
          These icons are provided as React components through React Icons. We
          adjust their size and color to fit the interface and animate the
          mobile menu icon. The imported SVG paths are unchanged.
        </p>
        <p className="mt-3">
          The GitHub mark identifies GitHub links. Its use does not imply
          endorsement by GitHub or the icon creators.
        </p>
        <a
          href={`${import.meta.env.BASE_URL}THIRD_PARTY_NOTICES.txt`}
          className={`mt-5 inline-block ${creditLinkClasses}`}
        >
          Full third-party notices
        </a>
      </section>
    </TopicLayout>
  );
}
