# Molla Nazmus Saqib — Project & Operations Coordinator

A white and sky-blue portfolio built with Vite, JavaScript, and Three.js. Home opens with an interactive seven-stage job workflow, followed by professional evidence. The seven-workplace journey remains available for deeper exploration.

![Professional overview and interactive career journey](docs/preview.png)

## Development

Use Node.js 22.12+ and the existing checkout at `/workspace/Portfolio` in the prepared cloud environment. Setup was verified with Node.js 24.19.0 and npm 11.9.0.

```sh
npm ci --no-audit --no-fund
npm run dev -- --port 5173 --strictPort
```

Fonts, illustrations, project images and the character are bundled or generated locally. The application needs no backend, API key or external asset service. Keep uploaded source documents and confidential records outside `public/` and `dist/`.

## Build, test and publish

The public project site is https://nazmus-saqib.github.io/Portfolio/.

```sh
npm run build -- --base=/Portfolio/
npm run preview -- --base=/Portfolio/ --port 4174 --strictPort
PORTFOLIO_TEST_URL=http://127.0.0.1:4174/Portfolio/ npm test
```

Playwright uses `/usr/bin/chromium`, or `CHROMIUM_PATH` when supplied. The preview server must run in a separate session. A quick deployment-path check is `npm test -- tests/pages.spec.js` with the same `PORTFOLIO_TEST_URL`.

`main` contains editable source. `gh-pages` contains a tested copy of `dist/`, `.nojekyll`, and any existing `CNAME`. GitHub Pages deploys from that branch's root. Building or pushing alone does not establish that the public deployment succeeded; check the deployment and public assets separately.

## Navigation and accessibility

- Home opens at the start of the curved chronological career road. Home presents the seven Trello stages, risk guards, a Regular/Rush job switch, professional highlights and open situation and template groups with individually collapsed entries. Older workflow bookmarks open Home.
- Journey starts with Identify BDA and continues through The UPS Store Canada (06), Dynamic Infotech (05), Innovibiz Inc. (04), iStoreiSend, iQuantile and Synesis IT. The map, keyboard order and Reading View follow the same seven-employer sequence. Overlapping roles are labelled.
- Workplace labels show numbered company names. In Journey and Reading View, each employer’s projects follow the dates, and Identify BDA’s workflow comes before the contribution cards.
- The world footer shows “Choose a company. I’ll take you there.” between the email action and Explore controls, wrapping above them in compact scenes. Explore mode shows movement guidance instead.
- Meet me today and Start a conversation open the same email chooser, with Gmail and Outlook compose links, an email-app link and a copy-address option. The webmail options work without a configured desktop mail handler. Closing the chooser restores the selected panel, Journey stop and keyboard focus. Current experience at Identify BDA remains available from the professional overview.
- Projects opens with Operations. The other filters are Earlier digital work, Technical Support, and All. All lists the 12 selected cases in that category order. With JavaScript disabled, category links jump to the same groups. Journey and Reading View link each work project from its employer.
- Each project has a shareable `?project=id` URL, such as `?project=human-appeal-ris25-promotion`, with browser history support.
- Focus on content uses Reading View to preserve the selected section and its content. Home substitutes a plain ordered workflow list for the infographic, and Journey expands into all seven employment chapters.
- On phones, the professional overview takes priority; visitors choose when to open the 3D journey. Desktop restores the earlier proportions: a wider interactive world alongside a details panel sized for each desktop breakpoint. Reduced motion, pause, keyboard navigation and a no-WebGL alternative remain available.
- The résumé stays explicitly labelled on phones. Delivered HTML also provides professional and project summaries with working résumé and email links when JavaScript is disabled.

## Content and source files

- `src/content.js`: career history, the project registry, qualifications, skills and the shared workflow data.
- `src/workflow-infographic.js` and `src/workflow-infographic.css`: the interactive Home infographic, Reading View list, and work situations and template disclosures.
- `scripts/static-workflow.mjs` and `vite.config.js`: generate the checked-in no-JavaScript workflow markup in `index.html` and keep the served/build version aligned. Run `node scripts/static-workflow.mjs` after changing workflow data, or append `--check` to verify the checked-in HTML.
- `src/projects/<project-id>/webpages/`: editable case-study content and project-specific page source.
- `src/projects/coordination/`: shared coordination case details and the registry for Identify BDA projects.
- `src/main.js`: navigation, dialog URLs, reading mode and scene startup.
- `src/career-context.js` and `src/career-context.css`: the illustrative Identify BDA status update.
- `src/recruiter-view.js`: concise professional overview. Résumé and Contact remain accessible through the main navigation.
- `src/project-view.js` and `src/coordination-case-view.js`: digital and coordination case presentation.
- `src/case-study-sections.js`: original project pictures and interactive supporting studies.
- `src/profile-view.js` and `src/contribution-view.js`: Home profile and employer details.
- `src/world.js` and `src/character.js`: locally generated career world and the brown-jacket character.
- `public/projects/<project-id>/images/`: project artwork, photos, prototypes and full-size gallery images.
- `public/icons/`: shared site icons.
- `public/pages/`: standalone site pages. The old `/resume.html` link opens the résumé page here.
- `public/Molla_Nazmus_Saqib_Project_Coordinator_Resume.pdf`: the portfolio’s linked résumé at its existing download URL.
- `public/images/social-preview.png`: the portfolio’s social sharing image.
- `docs/audit-validation.md`: validation evidence and the pending three-person comprehension study.

The primary email matches the approved résumé. Project tools are grouped by their practical use and remain listed in the relevant work examples and case studies. The broad professional headline and the Identify employment title are deliberately distinct. Counts use supported client and supplier figures. No unverified monthly project count, invented savings or research outcomes are presented. Earlier design projects retain their original individual, team or academic context, and reconstructed supporting studies remain labelled.

`package-lock.json` pins dependencies. See [third-party notices](THIRD_PARTY_NOTICES.md) for bundled font and library licenses.


## Content review

The local content revision makes management decision support, supplier trade-offs,
approval gates and technical handoffs easier to find without adding projects or
changing the 3D experience. Five current-work cases retain their original IDs and
types. Multi-city and invoice results lead with the supported result and keep a
visible evidence-boundary note. Status examples, milestone tables and supplier
checklists are explicitly illustrative, with fictional placeholders.

See [content review validation](docs/content-review.md) for the changed-file map,
local checks and evidence limits. The review does not constitute publication.
