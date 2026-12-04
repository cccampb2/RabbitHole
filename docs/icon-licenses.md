# Icon license audit

Audited on December 2, 2026 against the application's imports and the installed
`react-icons` 5.7.0 package. The resulting implementation provides a `/credits`
page linked from the shared footer, plus a single maintained
[third-party icon notices file](../public/THIRD_PARTY_NOTICES.txt) that ships with
the production build.

## Icons used by the application

There are 25 distinct imported icons from four sets. React Icons supplies their
React components, but each set retains its own license; the package's MIT license
does not replace those terms. See the
[React Icons license](https://github.com/react-icons/react-icons/blob/master/LICENSE)
and the installed package's `LICENSE` and `lib/iconsManifest.mjs`.

| Set                 | Imports                                            | License and attribution                                                                                                             |
| ------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Lucide              | 22 icons from `react-icons/lu`                     | ISC; retain the Lucide notice. Also preserve the Feather MIT notice for icons derived from Feather.                                 |
| Font Awesome 5 Free | `FaGithub` from `react-icons/fa`                   | CC BY 4.0 for SVG/JavaScript icons; credit Font Awesome and Fonticons, Inc., link the source and license, and describe adaptations. |
| Game Icons          | `GiHamburgerMenu` from `react-icons/gi`            | CC BY 3.0; credit **Delapouite**, include the title **Hamburger menu**, link the source and license, and describe adaptations.      |
| Line Awesome        | `LiaLongArrowAltRightSolid` from `react-icons/lia` | MIT option offered by Icons8; retain its copyright and permission notice.                                                           |

The Lucide imports are:

```text
LuArrowDownRight, LuArrowLeft, LuArrowUpRight, LuBookOpen, LuBoxes, LuBraces,
LuCheck, LuChevronDown, LuClock, LuGitBranch, LuGitPullRequest, LuLayers,
LuNetwork, LuPause, LuPlay, LuRotateCcw, LuScanSearch, LuSearch, LuSparkles,
LuStepBack, LuStepForward, LuX
```

The three other sets are used in
[`SiteHeader.tsx`](../src/components/layout/SiteHeader.tsx). Lucide is used across
the header, footer, homepage, topic components, 404 recovery links, and trace
controls.

## Upstream requirements

- [Lucide's full license](https://lucide.dev/license) includes an ISC license
  credited to Lucide Icons and Contributors and a separate MIT section credited
  to Cole Bemis for Feather-derived icons. Used names such as `arrow-down-right`,
  `arrow-left`, `arrow-up-right`, `check`, `chevron-down`, `clock`, `search`, and
  `x` appear in that Feather list. Preserve both sections rather than treating
  every Lucide icon as covered solely by ISC.
- [Font Awesome's Free license](https://fontawesome.com/license/free) assigns
  CC BY 4.0 to SVG and JavaScript icon files. The SIL OFL terms for font files
  are not the relevant icon format here. The
  [CC BY 4.0 terms](https://creativecommons.org/licenses/by/4.0/) require credit,
  a license link, and an indication of modifications. The GitHub mark is used
  to identify links to GitHub, rather than to imply endorsement.
- The [Hamburger menu source page](https://game-icons.net/1x1/delapouite/hamburger-menu.html)
  identifies Delapouite as its creator and licenses it under
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). That license also
  calls for the supplied title when giving credit.
- [Line Awesome's license](https://github.com/icons8/line-awesome/blob/master/LICENSE.md)
  offers MIT or an alternative license. Use its MIT option and retain the full
  notice credited to Icons8.
- React Icons' own MIT notice credits
  `2018 kamijin_fanta <kamijin@live.jp>`. Retain that notice for its component
  implementation as well as the upstream artwork licenses.

The project's presentation changes include React component packaging through
React Icons, CSS sizing and coloring, and animation of the mobile menu icon.
The imported SVG path data is not edited by the application. State these changes
with the Creative Commons credits instead of claiming the icons were authored
by RabbitNotation or supplied entirely unchanged.

## Shipped attribution

The audit found no project attribution file or Credits link, and the original
built JavaScript did not contain the searched creator notices. Keeping notices
only inside `node_modules` did not include them in the deployed website.

The implementation now includes:

- [`CreditsPage.tsx`](../src/pages/CreditsPage.tsx), served at `/credits` through
  an explicit App route. It credits all four icon sets, the Feather artwork
  inherited by Lucide, and React Icons. It includes creator links, icon source
  links, license links, and presentation/adaptation notes.
- A **Credits** link beside the open-source note in the shared footer.
  Opening the page resets the previous page's scroll position to the top.
- [`public/THIRD_PARTY_NOTICES.txt`](../public/THIRD_PARTY_NOTICES.txt), linked
  from the Credits page and repository docs. It preserves the full React Icons
  MIT, Lucide ISC and Feather MIT, and selected Line Awesome MIT notices. It also
  includes Font Awesome's original GitHub SVG attribution and Free license
  notice, plus the Creative Commons author, title, source, license, and change
  information for the GitHub and hamburger icons.

[Vite copies public files to the build unchanged](https://vite.dev/guide/assets.html#the-public-directory),
so this file accompanies the website at `/THIRD_PARTY_NOTICES.txt`. The Credits
page uses the configured Vite base URL for its link. This inventory and notice
file cover the current icons and their component wrapper; they are not a full
audit of every application, build-tool, or transitive dependency.

## Maintain the credits

1. Check the original artwork license before adding a new icon set or an icon
   with individual author credit. The React Icons package's license is separate.
2. Update this inventory, the Credits page, and the public notice file together.
   Preserve required full notices and Creative Commons creator, title, source,
   license, and modification information.
3. Keep the public notice file as the single maintained copy; do not edit its
   generated `dist/` copy or rely on comments surviving JavaScript bundling.
4. After dependency updates that affect licensing, review the upstream notices
   and refresh the copied text without rewriting its copyright or terms.
5. Run the App route/navigation tests and compare the built notice file with the
   public source before publishing. Check that the footer link, external credits,
   and public notice link work in the browser.

## Other graphics checked

The 404 illustration is an inline project SVG, and the homepage rings are built
from project markup and styling. They are not additional imported icon sets.
The rabbit favicon was generated for this project during development.

`src/assets/react.svg` and `src/assets/vite.svg` are unreferenced starter graphics;
no application imports or CSS references to them were found. They are outside
the 25 used icons above. Before distributing those files as part of the source,
either remove the unused copies or record their own upstream terms. They were
not deleted or relicensed by this audit. Other PNG artwork is not covered by this
icon-set audit.
