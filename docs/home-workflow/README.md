# Home workflow review

This local review branch starts at published main commit `a0791ef`. It combines the original request to put the animated workflow on Home with the subsequent removal of the two Home sub-tabs and the shorter, risk-first design reference.

## Review commands

From the linked `home-workflow` worktree:

```sh
git log --oneline origin/main..HEAD
git diff --stat origin/main...HEAD
npm ci --no-audit --no-fund
node scripts/static-workflow.mjs --check
npm run build -- --base=/Portfolio/
npm run preview -- --base=/Portfolio/ --port 4174 --strictPort
```

In a second terminal, run the browser suite against that preview.

```sh
PORTFOLIO_TEST_URL=http://127.0.0.1:4174/Portfolio/ CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm test
```

## Screenshot comparison

The screenshots are review evidence in this directory and are outside `public/` and the production build. Each viewport is captured before and after at 1440 × 900 and 390 × 844.

- **Home:** `before-*-home.png`, `after-*-home.png`.
- **Regular and rush workflow:** the baseline had a separate Work Process page and no inline Rush switch. `before-*-work-process.png` and `before-*-rush-simulator.png` capture the nearest available equivalent. Compare with `after-*-workflow-regular.png` and `after-*-workflow-rush.png`.
- **Open disclosures:** the baseline had separate issue and template previews. Compare `before-*-open-issue.png` and `before-*-open-tool.png` with `after-*-open-issues.png` and `after-*-open-templates.png`.
- **Reading View:** `before-*-reading-view.png`, `after-*-reading-view.png`.

Screenshots use reduced motion for repeatable comparison. The automated workflow tests exercise playback separately.

## Report only

- The linked [résumé](../../public/Molla_Nazmus_Saqib_Project_Coordinator_Resume.pdf) lists Graphic Designer at The UPS Store Canada, October 2023 to September 2024. The workplace road and static career timeline still contain six employers and omit that role.
- The `6–10 projects delivered per month` tile is absent from the linked résumé. It remains in the site's four stat tiles as requested.
- PeopleCert calls the entry-level certification **ITIL Foundation (Version 5)**. The training provider's public page lists ITIL 4 Foundation Training & Certification. The exact registered course or enrolment could not be confirmed from the résumé or these public pages. The existing ITIL Version 5 information is retained in the source and static fallback. [PeopleCert](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154) · [Global Skills Development Agency](https://www.globalskills.com.bd/classroom/33/itil-4-foundation-training-and-certification)
- Identify BDA in Journey measured 515 visible-text words (including contribution labels and buttons) and 3,111 px of scrollable content in a 729 px panel at 1440 × 900, approximately 4.3 panel heights. Employer names, role titles, dates and Journey content were preserved.

The previous personal-story and education data remain in the source. The latest request removes their interactive Home panel and the Profile/How I got here switch. The static fallback retains its wider résumé and career information.

## Verification

- Production build passed. The existing Three.js world chunk exceeds Vite’s 500 kB warning threshold in both builds. No new build warnings appeared.
- The generated no-JavaScript workflow matches the shared content (`node scripts/static-workflow.mjs --check`).
- All 68 Playwright tests passed. Coverage includes the seven stages, regular and rush content, Trello field and label changes, autoplay and reduced motion, responsive layout, old links, the simulator, Reading View and project navigation.
- axe-core 4.10.3 returned zero violations across eight screens. The explicitly enabled `label-content-name-mismatch` rule reported six serious violations on the baseline Home and zero after the fix. The audit covered desktop and mobile Home, rush mode and expanded Trello details, the Identify BDA stop and the simulator dialog. The audit tool was installed outside the project for verification.
- The additional `after-*-read-more.png` and `after-*-trello-card.png` screenshots show the expanded stage and card details. The revised workflow leads with a green risk guard, a short action summary, optional full-text expansions and a compact Trello strip. Reading View and the static fallback expose the full stage copy.

### First-load bytes

Successful, unique same-origin resources loaded before interaction were collected from a fresh production preview at each viewport, with desktop scene and fonts loaded. The gzip column sums individual resource files compressed at level 9, using the same method for both builds.

| Viewport | Before raw | After raw | Before gzip | After gzip | Gzip change |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 1,036,273 | 1,009,326 | 312,284 | 306,567 | −5,717 |
| 390 × 844 | 466,269 | 439,375 | 145,670 | 139,963 | −5,707 |

Both results meet the +10 KB gzip target. No dependencies, fonts or external assets were added. The branch is local and no deployment was performed.

## Follow-up compact design

The second pasted request supplied Part A only and ended midway through its Reading View instruction. The implemented update uses the available Part A requirements and the user's subsequent screenshots and publishing instruction. The new branch `home-workflow-character` descends from the reviewed workflow branch and published main. The requested character and Identify stop changes were mentioned in the commit outline, but their implementation requirements were absent from the supplied text.

- Home opens directly to the professional overview, with both Profile and How I got here controls and the personal story view removed. Independent education, tools and professional facts remain in data, the résumé and the static fallback as applicable.
- The availability chip and three proof tiles match the supplied text. The earlier monthly project and country tiles are retained behind `SHOW_MONTHLY_PROJECTS = false`.
- The stage detail now stacks the green risk guard, short action, Read more and responsible party. Only the Trello tracking chip remains in the toolbar. The previous field/label dashboard and its controls were removed. The full stage wording, existing issue and template previews, simulator and career road are preserved.
- The production build and static markup check passed, all 68 browser tests passed, and axe-core returned zero violations on eight desktop/mobile screens. The existing Three.js size warning remains.
- The revised first-load gzip totals are 305,661 bytes at 1440 × 900 and 139,057 at 390 × 844. Both are 906 bytes below the previous workflow review build.

Updated desktop and mobile screenshots are named `compact-*.png`. See the review commands above for a local reproduction.
