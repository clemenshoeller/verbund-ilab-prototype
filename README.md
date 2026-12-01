# AI Competency Check – prototype

Clickable prototype from the WU Industry Lab project "Closing the AI Talent Gap in the Energy Industry" with VERBUND (deliverable D5).

It shows one idea: **one competency conversation per person and year, as part of the yearly appraisal talk, and what the company learns from all of them.** An employee does a self-check with cases and written tasks from the job, manager and employee agree on a level per competency against the target profile of the job family, choose at most two focus areas and a measure, and HR sees the totals without seeing a single person.

The logic behind it, from the research to a figure in the tool: findings from interviews and desk research → the common tasks of a job family today and in 2030 → the level each task needs per competency → the target profile (the highest level any task asks for, set in advance) → the gap to the level agreed in the conversation → measures that build the competencies with the largest gaps.

> A prototype with invented data; the AI competencies follow VERBUND's competency model, the rest of the content is a draft of the student team. Not approved for productive use (see [From prototype to productive use](#from-prototype-to-productive-use)).

## Contents

- [What it demonstrates](#what-it-demonstrates)
- [Open it without installing](#open-it-without-installing)
- [Run it](#run-it)
- [Functional, mocked, out of scope](#functional-mocked-out-of-scope)
- [Architecture](#architecture)
- [Configuration and secrets](#configuration-and-secrets)
- [Data and security](#data-and-security)
- [External services and AI](#external-services-and-ai)
- [Dependencies and licences](#dependencies-and-licences)
- [Tests](#tests)
- [Assumptions](#assumptions)
- [Known limitations](#known-limitations)
- [From prototype to productive use](#from-prototype-to-productive-use)
- [Handover checklist](#handover-checklist)

## What it demonstrates

Three roles, chosen in the "View as" menu at the top right. The switch is provisional; there is no login.

| Role | Pages | What they are for |
|---|---|---|
| Employee | My profile, Self-check, My data | Find out where one stands with 9 to 11 short cases and 3 to 4 written tasks from the job (36 minutes, never more than 40); get an own result with ideas and course links; decide whether to share it; see the agreed levels, the plan and how the own job changes until 2030; see what is stored and who sees it |
| Manager | Dashboard, Team (as list or board), record of a person with the guided conversation, Target profiles | Know what to do next; hold the conversation step by step, read the written work sample of the employee and rate it; keep the development plan |
| HR | Dashboard, Gap analysis (tabs: competency gaps, changing tasks, personas), Teams (tabs: teams, skills by unit, roles), Competency model (tabs: job family profiles, core competencies, measures, role profiles), Plan (tabs: roadmap, governance) | See where the organisation stands today and how much of the 2030 profiles is reached, how tasks change, where to act first, which roles rest on one person, how the model is kept current |

What came in after the jour fixe with VERBUND of 24.11.2026 and the feedback of 27.11.2026:

| Wish | In the prototype |
|---|---|
| A deeper assessment, case-based instead of a self-rating, 40 minutes at most | The self-check mixes two kinds of steps. A case is a situation from the job and four ways to handle it, one per level, in mixed order and without the level shown; some are written per job family. The level of a competency is the highest one reached in at least two thirds of its cases (`src/lib/scoring.ts`). A written task asks what the person really did ("Take an AI result you used ... how did you check it?"); nothing rates the text automatically. In the conversation the manager sees it as a work sample with what to look for per level, and rates it. A test keeps every family under 40 minutes |
| The self-check can stay with the employee | The result is shown to the employee at once and is private. The manager sees it only after "Share with ..."; the conversation works either way |
| Measures only as a hint and a link, no e-learning inside | Every training measure names where to start: entries of VERBUND's own catalogue (assumed to exist) and links to public courses and videos. They appear in the self-check result, in the profile and in the list of measures |
| Use the measures the team worked out | The measures follow the interviews: starter training before licences, review of AI output, use cases from the own job, leaders go first, champions and AI café, planned time to try, upskilling before hiring |
| Gap analysis beyond AI: how tasks change, AI and general competencies | "Changing tasks" shows per job family the common tasks today and in 2030 and what they need; three general competencies are part of the profiles, the self-check and all figures. Since 28.11.2026 the content follows the team's competency framework (Elena Hametner): three layers (VERBUND's six AI competencies, seven further skills with the interviews that name them, tasks per job family), shown under Competency model, Competencies |
| The target state is set in advance and tracked | The target profile is calculated from the tasks (a test checks it). The HR dashboard shows the share of the 2030 profiles that is reached and the planned path to 2030; employee and personas show the same share |
| No current-state data: personas | "Personas" shows a beginner, an advanced user and an expert per job family with their gaps and fitting measures, marked as simulated. The same personas can fill the self-check in a demo |
| Skills dashboard per job unit, overview of all roles | "Skills by unit" (unit by competency) and "Roles" (holders per role, roles held by one person, required profile) |
| HR uploads job descriptions, profiles adapt | "Upload": paste a job description or choose a text file, review the tasks and levels read from it, see its skills clustered by competency and the job family it reads like, apply. The target profile of the family is raised where the text asks for more. Mocked with keyword rules; no AI model is called |
| Requirements of the job, not only of the job family (28.11.2026) | Role profiles: HR creates one from the job description of a role (Competency model, Role profiles); a manager assigns it to the team members who hold the role, in the record of the person. The person is then measured against the job family plus what the role asks for: self-check, conversation, gap, measures and the HR totals use these targets. In the conversation the manager sees which task of the role sets a level. Three role profiles are assigned in the demo team, two more can be assigned |
| A stronger logic behind the front end | The rules are functions with tests: level from cases, target from tasks, share of the 2030 profile, ranking of measures, upload analysis |
| Findings must feed the logic of the tool | The chain from findings to measures is shown on "Changing tasks"; tasks, levels and measures sit in one content file |

The manager's record of a person shows where the self-check and the manager's view were apart, on the level scale and linked to that step of the conversation; the team dashboard shows per competency who has reached the 2030 target and can help others, and flags a skill held by only one person. Both ideas come from Abdullah's prototype "Team skills compass" in the student team.

The start page walks through one person's journey and gives the reasons for the design, with sources. "Data model and status" lists the records behind the screens.

Design principles: every page opens with a sentence that states the result; levels are described in behaviour with an example per job family; detail opens on demand; the check serves development only; HR sees groups from five rated employees up.

## Open it without installing

| Way | How |
|---|---|
| Link | https://clemenshoeller.github.io/verbund-ilab-prototype/ opens the current version in the browser. Published by GitHub Pages on every push to `main` |
| One file | `npm run build:single` writes `dist-single/ai-competency-check.html`, about 500 kB. Send it by mail or chat; a double click opens it in the browser, without a server and offline |

Both hold only the built app with the invented data. What someone enters stays in that person's browser.

## Run it

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:5173 (next free port if taken)
npm test           # 131 tests
npm run lint       # code and accessibility rules
npm run build      # production build in dist/
npm run build:single   # the same as one HTML file in dist-single/
```

With Docker. The container listens on port 8080 and runs without root:

```bash
docker build -t ai-competency-check .
docker run --rm -p 8080:8080 ai-competency-check
```

Then open http://localhost:8080. `GET /healthz` answers `ok`.

On OpenShift: `deploy/openshift.yaml` holds a Deployment, a Service and a Route. Push the image to a registry the cluster can reach, replace the image placeholder and apply the file. The Deployment and the Service are rolled out on a Kubernetes cluster (kind) in CI on every push, under the restricted pod security standard and with a random user ID, the way OpenShift starts containers. They were not applied to an OpenShift cluster; the Route is specific to OpenShift and untested.

### Change the content without coding

| File | Contains |
|---|---|
| `src/data/content.json` | Levels, competencies with their cases, questions and examples, job families with their tasks, target profiles and personas, measures with course links, roadmap, governance |
| `src/data/org.json` | Sample organisation: 9 teams, 85 invented employees, their ratings and agreed measures |

Edit `content.json`, save, and the running app updates. `org.json` is generated: change `scripts/generate-sample-org.mjs` and run `npm run sample-data` (same seed, same file). `npm test` checks that profiles and measures only point to existing competencies and levels, that every target profile equals what its tasks need, that every case has one answer per level, that every written task says what to look for at each level, and that no self-check takes more than 40 minutes.

## Functional, mocked, out of scope

| Part | State |
|---|---|
| Navigation, search, lists with filters and sorting, records, preview panel, pipeline | Functional |
| Self-check with cases and written tasks, own result, sharing, guided conversation with the written work sample, focus areas, measures with status | Functional; saved in the browser only (`localStorage`), deleted by "Reset demo data" |
| Key figures, trend, heatmap, prioritised gaps, use of measures, share of the 2030 profile, skills by unit, roles | Functional; calculated from the ratings (`src/lib/metrics.ts`, `src/lib/scoring.ts`) |
| Tasks today and in 2030, target profiles that follow from them, personas | Functional; the tasks, levels and personas are a draft from the team's research |
| Course links | Functional; links to public courses and videos as examples. Entries of VERBUND's own catalogue are **assumed** |
| Upload of a job description | **Mocked**: keyword rules in the browser stand in for a language model (`src/lib/jobprofile.ts`); text files only; nothing leaves the browser |
| Switch between employee, manager and HR | **Provisional**: chosen by hand |
| Backend and database | **Mocked**: `src/api/dataSource.ts` returns two JSON files |
| AI competencies: names, groups, definitions, behaviour anchors, reasons | From VERBUND's internal concept "Kompetenzmodell goes AI" (15.10.2026, dimension "Miteinander \| AI nutzen"), translated by the student team; use in the prototype and this repository approved by VERBUND (22.11.2026) |
| Levels, cases, written tasks, conversation questions, job examples, general competencies, tasks, target profiles, personas, measures | **Draft** by the student team from its interviews and desk research. VERBUND's own general competencies were not available to the team; three general competencies stand in for them |
| Roadmap and governance | **Draft** texts, a first proposal of the student team |
| Employees, teams, ratings | **Simulated**, generated with a fixed seed; all persons are invented. Every figure shows how the analysis works and is no finding about VERBUND |
| Login, roles, access control | **Out of scope** |
| Saving on a server, several users, correction of own data | **Out of scope** |
| Connection to HR systems, learning systems or any VERBUND system | **Out of scope** |
| German user interface, accessibility audit | **Out of scope** |

## Architecture

A static single-page app: React 19, TypeScript, Vite. In the container, nginx serves the built files. There is no server-side code.

```
src/
  api/dataSource.ts    the only place data is read (mock now, backend later)
  data/                content.json, org.json
  types.ts             the data model
  data.tsx, ui.tsx     shared state: content and ratings; confirmations and preview panel
  lib/gap.ts           gaps and status of one person
  lib/metrics.ts       totals, trend, heatmap, priorities
  lib/workflow.ts      stages, next steps, use of measures
  lib/scoring.ts       level from the cases, share of the 2030 profile, path to 2030, ranking of measures
  lib/jobprofile.ts    target profile from tasks; role profiles and the profile of a person; reading a job description (mocked)
  lib/store.ts         ratings, measures and uploads in the browser
  lib/router.ts        hash routing, needs no server rules
  pages/me/            employee: Me, SelfCheck
  pages/team/          manager: Home, Pipeline, People, Person, Conversation
  pages/hr/            HR: Home, GapAnalysis, JobChange (tasks, personas), Teams, Units (skills, roles), Competencies, Upload, Plans
  pages/               Start, Profiles, About
  components/          search, View-as menu, preview drawer, KPI tile, level path, icons, ...
  styles.css           one stylesheet with the design tokens at the top
  app.test.tsx         click tests of the whole app
  a11y.test.tsx        accessibility tests with axe-core
scripts/generate-sample-org.mjs   builds data/org.json
scripts/build-single.mjs          packs the build into one HTML file
deploy/nginx.conf, deploy/openshift.yaml
Dockerfile, .github/workflows/ci.yml (checks), .github/workflows/pages.yml (demo link), biome.json (lint rules)
```

Data model (details in `src/types.ts` and on the page "Data model and status"): Competency with its cases, Job family with its tasks, target profile and personas, Team, Employee, Assessment with Ratings (answers to the cases, self-check level, text of the written task, manager, agreed, note), focus areas and whether the self-check is shared, Measure with course links, Assignment of a measure to a person.

### Deviation from the preferred stack

| Area | Preferred | Here | Reason and way back |
|---|---|---|---|
| Frontend | Blazor, Angular, React or Vue | React | On the list |
| Backend | .NET | None | Nothing is stored on a server; a clickable concept was asked for. A .NET API only has to serve the shapes in `src/types.ts` at `GET /content` and `GET /org`; set `VITE_DATA_SOURCE=api` and `VITE_API_BASE_URL` and the pages stay unchanged. Writing ratings back is not built |
| Database | PostgreSQL or Microsoft SQL Server | None; browser storage for the demo | The records map one to one to tables (one per record type above). Nothing has to be migrated, because the prototype holds only invented data |
| Deployment | OpenShift, at least Docker | Docker image for a non-root nginx, example OpenShift manifests | Image built and started as an arbitrary non-root user in CI; manifests not applied to a cluster |

## Configuration and secrets

There are no secrets in this project. Two settings exist, read at build time from environment variables; `.env.example` shows them with fictitious values, `.env` files are ignored by git.

| Variable | Default | Meaning |
|---|---|---|
| `VITE_DATA_SOURCE` | `mock` | `mock` reads the JSON files, `api` calls a backend |
| `VITE_API_BASE_URL` | empty | Base address of that backend |

Because Vite reads them at build time, changing them means building the image again: `docker build --build-arg VITE_DATA_SOURCE=api --build-arg VITE_API_BASE_URL=https://... .` With a backend on another address, `connect-src` in `deploy/nginx.conf` has to allow it.

Edits made in the app are saved in the browser together with a fingerprint of the sample data. If the sample data changes, old edits are dropped; saved content that cannot be read is dropped as well.

## Data and security

- No real VERBUND data, accounts, systems or interfaces. No personal data of real persons, apart from two team members named as sources of content.
- In mock mode the app makes no network requests after loading; ratings never leave the browser. Course links open the provider's page in a new tab when clicked; an uploaded job description is read in the browser and sent nowhere.
- Free text is length-limited in the browser (notes 300, written tasks 1,200, pasted job descriptions 6,000 characters; `maxLength` only) and shown as text (React escapes it). The code uses no `innerHTML`, no `eval` and writes nothing to the console.
- A page that fails shows a plain message without technical detail; if the whole app fails, the message offers to reset the demo data and reload.
- The demo link is public but asks search engines not to list it (`noindex`). GitHub Pages does not send the security headers named in the next point; they belong to the container.
- The container runs without root and sends a Content-Security-Policy, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` with every response; the nginx version is not shown. nginx writes an access log (IP address, browser) to the container output, except for `/healthz`. The page itself is never cached, the hashed asset files for a year.
- The git history is scanned for keys, tokens and passwords in CI (gitleaks): none.
- `npm audit` reports no known vulnerabilities (checked on every push).
- "HR sees no persons" and "groups under five are hidden" hold for every HR figure: totals, teams, competencies, heatmap, measures, previews and the dashboard, which shows nothing before five conversations are completed. One constant decides it (`MIN_GROUP` in `src/lib/metrics.ts`, with the helper `tooFew`). "No persons" means no ratings of single persons: team managers are shown by name and roles with their number of holders. Without a login these are rules of the display, not access control; the three roles are addresses (`#/me`, `#/team`, `#/hr`) that anyone can open.
- Keyboard: every control is reachable; the heading takes the focus after a page change; a skip button leads to the content; the search works with arrow keys; the page behind an open preview cannot be reached.

## External services and AI

Two external services were used to build the prototype; one of them, GitHub, also hosts the demo link. All VERBUND content (findings from the interviews, the competencies, job families, tasks, target profiles and measures) was worked out by the team in VERBUND GPT, VERBUND's own tool, and then entered into `src/data/content.json`; Claude Code was used for the technical framework around it. The app itself loads no analytics, fonts or other content from third parties.

| | GitHub | Claude Code (Anthropic) |
|---|---|---|
| Used for | Source code in a repository of a personal account, public since 17.11.2026 so that the demo link can be offered; GitHub Actions for tests and container build; GitHub Pages serves the built app at the demo link | Writing code, placeholder content and documentation, through the desktop app with a personal subscription |
| What goes there | Source code and invented data; with Pages also the built app. Visitors of the demo link reach GitHub's servers, which see their IP address | Instructions of the student team and the files of this repository, colours and fonts of public VERBUND material; no VERBUND data sets, credentials or systems. The only VERBUND material in the repository is the six AI competencies, which VERBUND approved for it |
| Where data is processed and stored | "GitHub stores data for GitHub.com in the USA" by default; a choice of region exists only for GitHub Enterprise Cloud with data residency [1]. The privacy statement names processing in the US and other countries [2] | Runs locally; prompts, file contents and command output go to Anthropic over TLS [8]. For commercial products the data "is stored in the US" [11]; for personal plans no page states the location beyond "US servers or other countries" in the privacy policy [12] |
| Used for model training | Stored content of private repositories is not used [3][4]; since 17.11.2026 the repository is public, so that statement no longer covers it, and what the terms say for public repositories was not checked. Content given as input to AI features (Copilot) may be used unless opted out [3][4]. Copilot was not used for this repository | Personal plans (Free, Pro, Max): used for training when the setting "Help improve our AI models" is on, Claude Code included [8][9]. Commercial plans (Team, Enterprise, API): not used unless the customer opts in [8]. **Which way the setting is on the account used here was not checked** |
| Retention | Actions logs and artifacts 90 days by default, deletable earlier [6] | Personal plans: 30 days with the training setting off, up to 5 years with it on; deleted conversations leave the back end within 30 days [8][10]. Local transcripts lie in plain text under `~/.claude/projects/` [8] |
| Subprocessors | List published (for example AWS, Google Cloud, Cloudflare) [5] | List published in the Trust Center (for example Google Cloud, AWS, Azure, Cloudflare) [13] |
| Deletion | The owner can delete the repository; it can be restored for 90 days [6] | Conversations can be deleted; local transcripts with `claude purge` [8] |
| Access control | Anyone can read the public repository and open the demo link; only the owner and invited collaborators can change it. Two-factor authentication is required for contributors [7] | Bound to the personal account |
| Transfer and export | Transfer to another owner in the repository settings; `git clone` gives the full history, the ZIP download has no history [6] | Not applicable; the result is the code in the repository |

What follows for the handover:

- The repository lies in one student's personal GitHub account and has to be transferred to an account VERBUND or WU controls, or handed over as an archive (`git bundle` with history, or ZIP without).
- No VERBUND credentials, systems or data sets were entered into Claude Code; the VERBUND content was worked out in VERBUND GPT.
- The training setting of the Claude account should be checked and, if it is on, switched off for further work on the project (claude.ai → Settings → Privacy).

**Use of AI.** All code, the generic demo content (cases, sample organisation) and this documentation were written with Claude Code on instructions of the student team, and Claude Code entered the team's content into the content files; the content about VERBUND was worked out with VERBUND GPT (see above). Reviewed by: type check, lint with accessibility rules, 131 automated tests including an accessibility check with axe-core, dependency audit, a scan of the git history for secrets, click-throughs in the browser at desktop and phone width, and a second, independent review pass by an AI agent that had not written the code (see below). The independent review covered the state of 16.11.2026; later changes were checked by the automated tests and click-throughs only. A line-by-line review by a human developer has not taken place.

**Findings of the independent AI review (16.11.2026), all fixed and covered by tests:** the HR role showed figures that rested on one or two managers of a team; broken saved data could blank the app with no way back; saved edits could shadow new sample data; editing a note reopened a completed conversation; focus areas could lock after a level was raised; organisation-wide figures had no minimum group size; settings could not be passed to the container build. Accessibility: focus was lost on every page change, search results could not be reached by keyboard, the preview was not really modal, clickable rows were not announced as controls, the role menu had no keyboard support. Not acted on: the number of nginx worker processes under a small memory limit, judged a low risk.

Sources, opened on 16.11.2026 (effective dates as shown on the pages; they should be rechecked before being cited formally):
[1] https://docs.github.com/en/enterprise-cloud@latest/admin/data-residency/about-github-enterprise-cloud-with-data-residency ·
[2] https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement ·
[3] https://docs.github.com/en/site-policy/github-terms/github-terms-of-service ·
[4] https://github.blog/changelog/2026-03-25-updates-to-our-privacy-statement-and-terms-of-service-how-we-use-your-data/ ·
[5] https://docs.github.com/en/site-policy/privacy-policies/github-subprocessors ·
[6] https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository, https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository, https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository, https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives ·
[7] https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories, https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-two-factor-authentication ·
[8] https://code.claude.com/docs/en/data-usage ·
[9] https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training ·
[10] https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data ·
[11] https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers ·
[12] https://www.anthropic.com/legal/privacy ·
[13] https://trust.anthropic.com/subprocessors

## Dependencies and licences

| Package | Version | Licence | Use |
|---|---|---|---|
| react, react-dom (with scheduler) | 19.3.1 | MIT | runtime |
| vite | 8.4.0 | MIT | build |
| @vitejs/plugin-react | 6.3.0 | MIT | build |
| typescript | 7.0.2 | Apache-2.0 | type check |
| vitest | 5.1.2 | MIT | tests |
| jsdom | 31.0.1 | MIT | click tests |
| @testing-library/react, @testing-library/dom | 16.3.3, 10.4.2 | MIT | click tests |
| @types/react, @types/react-dom | 19.3.3, 19.3.0 | MIT | type check |
| @biomejs/biome | 2.6.9 | MIT OR Apache-2.0 | lint |
| axe-core | 4.14.1 | MPL-2.0 | accessibility tests |

Container images: `node:24-alpine` (build), `nginxinc/nginx-unprivileged:stable-alpine` (runtime). Exact versions of all packages are locked in `package-lock.json`. Only React (with scheduler) reaches the browser; its licence allows any further use. The repository itself carries no licence file; the rights to the code have not been settled yet.

## Tests

`npm test` runs 131 tests.

- **86 unit tests**: gaps and status in words, focus areas, totals and trend, heatmap, prioritisation, minimum group size, stages and next steps, loading of saved data, consistency of the content files; since 28.11.2026 also the level from the cases, the written tasks and what to look for in them, the time limit of the self-check, the target profile from the tasks, the share of the 2030 profile and the path to 2030, the personas, the ranking of measures, skills by unit and roles, and the reading of job descriptions in English and German.
- **2 accessibility tests** (`src/a11y.test.tsx`, axe-core): no violations on 33 pages, nor with the role list, the search results or a preview open. Colour contrast is excluded because the simulated browser cannot compute it.
- **43 click tests of the whole app** (`src/app.test.tsx`, jsdom and Testing Library): every page opens with a heading; every navigation link in every role works; the start page and the logo; the View-as list; the search with arrow keys; the preview panel for persons, pipeline cards and heatmap cells; the whole journey from the cases and written tasks of the self-check, its private result with course links, sharing it, the work sample the manager reads, through the conversation to the changed HR totals; that switching a tab inside a page keeps the place on the page; the self-check filled as a persona; changing tasks, personas, skills by unit and roles for HR, never with a person's name; a job description that raises a target profile and the reset that takes it back; the path to 2030; the list of differences in view, who on the team can help others, and that closing the preview does not move the page; the slimmed menus of manager and HR with their tabs; the definition and behaviour anchors of a competency for HR; reload and reset; and one test for each finding of the code review.

A second workflow (`.github/workflows/pages.yml`) runs the tests, builds the app and publishes it at the demo link on every push to `main`.

The CI workflow (`.github/workflows/ci.yml`) runs on every push to `main` and on pull requests, in four jobs: lint, tests, build and `npm audit` (fails from severity high); the container build with a start as an arbitrary non-root user, the health endpoint, the security and cache headers and a second build with settings passed in; a rollout of the manifests on a Kubernetes cluster; a scan of the whole git history for secrets (gitleaks). After a transfer to a GitHub organisation the gitleaks action needs a licence key, or has to be replaced by the gitleaks command line.

Manual test: as employee do the self-check (or use "Answer as ..." on its first page) and share the result; as manager open that person's conversation, agree all levels, choose a focus and a measure, complete it; check that the employee's profile and the HR figures changed; reset the demo data.

## Assumptions

- The check is part of the existing yearly appraisal talk and takes about twenty minutes.
- Six AI competencies in three groups (basic, future, leadership) and three general competencies, three described levels plus "not yet", one target profile per job family for today and for 2030.
- Wording and structure follow the team's "Future AI Competency Framework" in the version sent to VERBUND (11/2026): names of the six AI competencies, the seven human competencies, the five measures for success, and the job family profile of Software, IT & Data (ten task and skill areas with their change in 2026–27 and 2030, required future skills, emerging competencies, role evolution). The profiles of the other job families are still team drafts in the older format and follow once VERBUND has confirmed the format.
- The target profile of a job family is the highest level any of its tasks needs; it is set before anyone is assessed.
- A role profile belongs to one job family, is created by HR and assigned by the manager; it can raise a 2030 target for the people who hold the role and never lowers one. The person sees it.
- The self-check belongs to the employee and takes 40 minutes at most; a level counts when at least two thirds of the cases of a competency show it. Written tasks are rated by the manager, never by the tool.
- VERBUND offers the measures named here; the learning itself happens in its learning offer or at the provider, not in the tool.
- Three focus job families and managers as a separate group, as agreed in the project.
- Levels are agreed by two people; no AI rates anyone.
- The data serves development only and is not used for pay or appraisal.
- A person works on at most two focus areas at a time.
- Totals are shown from five rated employees up.

## Known limitations

- No backend, no login; data stays in one browser and does not sync between users.
- The further skills and their interview references follow the team's coding of the interviews (ids as in the team's interview sheet); the number of interviews is no weighting.
- The six AI competencies follow VERBUND's competency model; levels, cases, general competencies, tasks, target profiles, personas and measures are student-team drafts and will follow the results of the project, which are not final yet.
- The sample ratings are random around today's level, so the figures show how the screens work and are no finding. There is no current-state data for VERBUND.
- The cases and written tasks are written by the team and not tested with employees. A case with fixed answers shows what a person says they would do, not what they do; the written tasks ask for what was really done, but how a manager rates such a text depends on the manager. Whether the levels are valid and consistent between managers would have to be checked in a pilot.
- The upload reads text with keyword rules and misreads lines a person would understand; it can only raise the target of a competency that is already in the profile. Uploaded tasks apply to the whole job family, not to one role.
- Course links point to public pages that can change or disappear; they were opened on 28.11.2026.
- Gaps are ordered by urgency and size; strategic relevance is not weighted.
- Click and accessibility tests run in a simulated browser; there are no tests in real browsers, no visual regression tests and no check of colour contrast.
- The linter reports no errors and about 180 warnings, most of them places where the code assumes that a record exists (`!`) and the order of rules in the stylesheet.
- Cards in the pipeline cannot be dragged; they move when the state of the person changes.
- The look follows VERBUND's public material (company presentation, verbund.com, the V-Go app). VERBUND's fonts are licensed and replaced by the fallbacks its website names; no logo or other brand asset is included.

## From prototype to productive use

Following the guidelines makes the prototype easier to assess; it does not approve it. A productive tool would need VERBUND's Technology-Demand process and, in substance:

1. A backend with a database, login through the company directory, and roles enforced on the server.
2. A works agreement on recording competencies (purpose, access, retention), a data-protection assessment and information classification.
3. The real competency model, target profiles and measures, and a decision whether the tool stands alone or the logic moves into the existing HR system.
4. Architecture and security review, vulnerability assessment, an operating and support model.
5. A German user interface and an accessibility check.

## Handover checklist

Status against the minimum checklist of the technical guidelines.

| # | Item | Status | Where |
|---|---|---|---|
| 1 | No real VERBUND data or production credentials | Yes | Data and security |
| 2 | No secrets hardcoded | Yes; history searched | Configuration and secrets |
| 3 | Source code complete and accessible | Yes; repository public, still in a personal account | External services and AI |
| 4 | Can be installed and started from the documentation | Yes | Run it |
| 5 | Containerised, preferably OpenShift, at least Docker | Docker: yes, checked in CI. Kubernetes: Deployment and Service rolled out in CI under the restricted policy with a random user ID. OpenShift itself: not tried; the Route is untested | Run it |
| 6 | Configuration through environment variables or separate files | Yes; read at build time, passed to the container build as build arguments | Configuration and secrets |
| 7 | External dependencies and licences documented | Yes | Dependencies and licences |
| 8 | External cloud, SaaS and AI services listed | Yes (GitHub, Claude Code; VERBUND content in VERBUND GPT), with data location, training use, retention, subprocessors, deletion and export; the training setting of the Claude account is unchecked | External services and AI |
| 9 | AI-generated results and code reviewed | By lint, tests, accessibility checks and an independent AI review; no line-by-line review by a human developer | External services and AI |
| 10 | Mocked data, interfaces and functions identified | Yes | Functional, mocked, out of scope |
| 11 | Architecture and main components documented | Yes | Architecture |
| 12 | Tests or documented test procedures | Yes | Tests |
| 13 | Known limitations and security considerations | Yes | Known limitations; Data and security |
| 14 | Clearly distinguished from a production-ready solution | Yes; also stated in the app | From prototype to productive use |
| 15 | Recommendations for further development | Yes | From prototype to productive use |
