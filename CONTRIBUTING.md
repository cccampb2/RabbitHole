# Contributing to RabbitNotation

RabbitNotation aims to help people learn computer science and gain practical software
engineering experience. Contributions can include bug fixes, tests, documentation,
accessibility improvements, algorithms, and visualizations.

The project is in early development. Coordinate substantial work with a maintainer
so it fits the current architecture and development priorities.

## Choose and coordinate work

- Search existing issues and pull requests before proposing a change.
- For a feature, algorithm, data structure, or substantial refactor, discuss the
  scope and acceptance criteria in an issue before implementing it.
- To work on an existing issue, comment with your proposed approach and ask a
  maintainer to confirm ownership. Check whether someone is already working on it.
- Small corrections, such as fixing a documentation typo, can go directly into a
  focused pull request.
- If you cannot continue assigned work, leave an update so someone else can pick
  it up. Keep onboarding exercises separate from production issues.

If you are unsure where to start, ask for help identifying a small, useful task.

Automatic breadcrumb generation is reserved as a future contributor feature.
See the [planned feature](docs/architecture.md#planned-contributor-feature-automatic-breadcrumbs)
and coordinate ownership before starting. Repeated practice exercises should stay
separate from the application; contributions here should address real project
needs.

## Set up your working copy

Contributors without repository write access should
[fork RabbitNotation](https://github.com/cccampb2/RabbitHole/fork) and clone their fork.
Maintainers with write access can work on branches in the main repository.

Follow the [getting-started guide](docs/getting-started.md) for the Node version,
dependency installation, local development, and available commands.

Start each change from an up-to-date `main`. If you use a fork, synchronize its
`main` with the original repository first. Create a branch with a descriptive
name; for example:

```bash
git switch -c docs/clarify-setup
```

This creates and switches to a branch for the documentation change. Other useful
prefixes include `feat/`, `fix/`, and `test/`.

## Make a focused change

- Keep each pull request focused on one problem or feature.
- Follow existing TypeScript, React, styling, and formatting conventions. Reuse
  shared design tokens and components when they fit the task.
- Keep algorithm logic separate from React rendering. Agree on new algorithm,
  trace, or visualization interfaces before building substantial features.
- Add or update tests for changed behavior and relevant edge cases. Place unit
  and component tests beside their subjects using `.test.ts` or `.test.tsx`.
- Documentation-only changes generally do not need new automated tests.
- Update affected documentation so it describes the actual project behavior.
- Include dependency-file changes when intentionally adding or updating packages.

## Add and publish a page

- Reuse the [shared topic components](docs/architecture.md#topic-page-composition)
  for page width, breadcrumbs, headings, article sections, and sidebar navigation.
  Main directories share a design; individual lessons can choose their own
  relevant sections.
- Create a folder under `src/pages/` containing `page.tsx` and `metadata.ts`.
  For example, `src/pages/algorithms/sorting/bubble-sort/` derives the URL
  `/algorithms/sorting/bubble-sort`. Use these exact filenames; unrelated
  component files are not discovered as pages.
- Default-export a page component from `page.tsx`. Named-export `metadata` from
  `metadata.ts` and annotate it with `PageMetadata` from
  `src/catalog/pageTypes.ts`. Keeping metadata in a separate file also preserves
  the component-only exports expected by the React Fast Refresh lint rule.
- Every metadata object requires `title`, `description`, `published`, and `kind`.
  Use `kind: "topic"` for broad subjects; their cards show "Lessons and examples"
  and have no difficulty, complexity, or trace fields. Use `kind: "algorithm"`
  for algorithm lessons and supply `difficulty`, `complexity`, and `hasLiveTrace`.
  See the [catalog contract](docs/architecture.md#automatic-page-catalog) and
  [directory contract](docs/architecture.md#directory-data-and-filtering).
- Keep `published: false` while a page is unfinished. Change it to `true` when
  ready: the catalog adds its route, and published pages under `/algorithms/`
  appear in the Algorithms directory. Do not add a second directory entry or
  manually register the same catalog route in `App.tsx`. The home and Algorithms
  root pages remain explicitly registered there.
- Set `hasLiveTrace` to `true` only when the destination actually provides a
  working trace. `published` and `hasLiveTrace` serve different purposes: a
  completed text lesson can be published without a trace. Metadata does not
  implement either feature.
- Always supply both files, including for drafts. The catalog throws an error
  when a discovered page lacks metadata or metadata lacks its page component.
- Match sidebar IDs to actual section IDs. Supply breadcrumb destinations
  explicitly until automatic generation is implemented.
- Verify direct navigation and the directory link after publishing. Navbar,
  footer, homepage categories, and curated recommendations are maintained
  separately; automatic discovery does not add links to each of those areas.
  Recommendations in `Algorithms.tsx` retain their chosen order, but only matching
  published pages are displayed. Most current dropdown destinations still use
  the not-found route.

## Write educational content

Write for students taking their first computer science courses. Start with a
concrete example, explain unfamiliar terms, and state what the learner should
already know. Keep complexity claims accurate and include the assumptions behind
them, such as binary search requiring a sorted array.

Give each section a distinct purpose. Avoid repeating an overview paragraph under
a different heading or requiring every lesson to have identical sections. Keep
the shared visual styling while choosing useful headings, examples, comparisons,
and exercises for the subject.

Use difficulty labels for individual lessons rather than broad topics. Base a
label on prerequisites and explain them: "arrays and loops" is more useful than
"Beginner" alone. Beginner lessons should assume basic variables, loops,
functions, and arrays; harder lessons should identify which earlier ideas they
build on. Difficulty remains an editorial judgment, not an automatically measured
score.

## Validate locally

Before opening a pull request, run the combined quality checks:

```bash
npm run check
```

This runs ESLint, Prettier's formatting check, Vitest, TypeScript checking, and the
production build. Resolve failures before requesting review. The
[command reference](docs/getting-started.md#command-reference) explains individual
checks, watch mode, and the formatting command.

For interface changes, also inspect the affected behavior in the browser and
describe any manual verification in your pull request.

For navigation changes, check desktop and mobile layouts, link destinations, and
keyboard behavior such as Tab and Escape. The component tests cover interactions;
responsive styling and animation still need browser verification. See
[Testing](docs/testing.md#styling-and-browser-behavior) for the current limits and
planned browser coverage.

For directory changes, check search and difficulty together, clearing and
resetting controls, result counts, and empty results. For page changes, check
sidebar anchors, the header offset, and both 404 recovery links. The
[manual browser checklist](docs/testing.md#manual-browser-checklist) covers these
behaviors and the layout checks that jsdom does not perform.

For catalog changes, also verify both publication states: a draft has no generated
route or directory card, while a published page has both. Check recommendations
and their sidebar link when the available list changes. Restore unfinished pages
to `published: false` after previewing them locally.

## Open a pull request

Push your branch to your fork or the main repository, as appropriate. For the
example branch above:

```bash
git push -u origin docs/clarify-setup
```

This uploads the branch to `origin` and establishes its upstream connection. For
a fork-based contribution, `origin` should point to your fork.

Open a pull request targeting `main` in `cccampb2/RabbitHole`. Include:

- The problem being addressed and a link to its issue, when applicable.
- What changed and why the approach fits the problem.
- The checks you ran and their results.
- Screenshots or a short recording when they help explain an interface change.

Review the diff before submitting. Use a draft pull request when you want early
feedback on work that is still in progress.

GitHub Actions runs the **Quality Checks** workflow on pull requests. The
`quality` job is required before merging into `main`.

## Review and merge

Maintainers review correctness, scope, maintainability, tests, documentation, and
accessibility where relevant. Passing CI is one part of that review.

Respond to feedback, explain your reasoning, and push revisions to the same
branch. Those commits update the existing pull request and rerun its checks.
Keep the branch up to date with `main` when GitHub requires it.

Maintainers merge accepted changes after required checks pass and review feedback
is addressed. After merging, synchronize your local `main` and remove finished
branches.

Questions are welcome. Share what you tried, what you expected, and what happened
so reviewers can give useful guidance.
