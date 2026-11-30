# RabbitNotation

RabbitNotation is an educational project being built to teach algorithms, data
structures, problem-solving patterns, and computer science fundamentals through
interactive visualizations.

The goal is to explain how these ideas work, when to use them, and how to reason
about their time and space complexity. The project also aims to give students
practical experience contributing features, tests, documentation, and improvements
to a real application.

Explanations should be approachable for students taking their first computer
science courses: introduce ideas through concrete examples and explain technical
terms when they become useful.

## Project status

RabbitNotation is in early development. The repository currently includes:

- A React and TypeScript application with a shared layout, wordmark, and PNG favicon.
- React Router routes for the home page, the Algorithms directory, and a
  not-found page with links back to working pages.
- A floating desktop navbar with category dropdowns and a mobile navigation panel.
- A responsive homepage with a hero illustration, category cards, learning steps,
  and a contribution panel.
- A shared footer with category navigation and a GitHub link.
- An Algorithms directory with six topic entries and five algorithm entries,
  text search, difficulty filtering, result counts, and an empty-results message.
- Shared topic-page components for breadcrumbs, headings, article sections, and
  a sticky desktop sidebar.
- A centered 404 page with a decorative SVG illustration and recovery links.
- Smooth anchor scrolling and animations that respect reduced-motion preferences.
- Shared dark-theme colors and typography using Tailwind CSS v4.
- ESLint, TypeScript checking, and Prettier formatting commands.
- Twenty-three tests across five files covering routing, 404 recovery, desktop
  and mobile navigation, homepage links, directory filtering, and card metadata.
- A combined local quality-check command and development setup guide.
- GitHub Actions CI for pull requests and pushes to `main`.

The directory lists topics and algorithm lessons whose destination pages have not
been implemented yet. Those links, along with most navbar destinations, currently
show the not-found page. All algorithm entries have `hasLiveTrace: false`;
directory metadata does not mean an algorithm implementation or trace exists.

The Concepts, Data Structures, and Patterns directories, individual lessons,
algorithm implementations, execution traces, playback controls, and automated
browser tests remain planned work. The additional main directories will reuse the
shared design, while individual lessons can use sections suited to their subject.

## Tech stack

- **Application:** React, TypeScript, and React Router in declarative mode.
- **Build and styling:** Vite and Tailwind CSS v4.
- **Icons:** React Icons.
- **Testing:** Vitest, React Testing Library, user-event, jest-dom, and jsdom.
- **Code quality:** ESLint and Prettier.

The project's tested Node.js version is recorded in [`.nvmrc`](.nvmrc).

## Getting started

Follow the [getting-started guide](docs/getting-started.md) for environment
requirements, dependency installation, local development, testing, formatting, and
production previews.

Before submitting changes, follow the guide's
[quality-check instructions](docs/getting-started.md#check-your-changes).

## Project guides

- [Architecture](docs/architecture.md): current structure and planned boundaries.
- [Testing](docs/testing.md): test tools, conventions, and current coverage.
- [Contributing](CONTRIBUTING.md): coordination, pull requests, and review.
