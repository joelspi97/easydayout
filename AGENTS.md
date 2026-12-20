# Easy Day Out

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Application plan

When available, read the [EasyDayOut app plan](docs/private/app-plan.md) before planning or implementing a feature. It defines the MVP scope, user journeys, saved-plan lifecycle and API limits. Keep it current when product decisions change. The private docs are optional in checkouts that omit them.

Sydney is the only city. The textarea toolbar includes an optional Suburb dropdown. Default to **Any suburb** and allow the prompt to narrow the area. Ask for clarification if the locations conflict. Keep discovery and replacements inside the resolved area.

The Sydney MVP uses Geoapify for discovery, place details, walking times, routes and tiles. Leaflet renders the map. When available, read the [Sydney coverage and attribution review](docs/private/geoapify-sydney.md) for area filters, place IDs, missing fields and credits. Follow [Geoapify's attribution requirements](https://www.geoapify.com/terms-and-conditions/) for Geoapify and OpenStreetMap, including list-only views. Keep Google sign-in through Supabase and the external Open in Google Maps link independent of the map provider.

Use one structured OpenAI call per generation for the plan and all activity explanations. Keep provider responses out of OpenAI and raw prompts out of Geoapify. Select venues and check schedules in the backend. Reuse explanations on swaps and reopens. Use original fixtures for automated tests.

Use the [placeholder image guide](docs/placeholder-images.md) for saved covers and every itinerary stop. Never fetch venue photos. Keep the guide in sync with changes to categories or image filenames.

## Technology stack

- The application uses Next.js 16 with the App Router in `src/app`, React 19, TypeScript and Turbopack.
- Tailwind CSS 4 handles styling. ESLint uses the Next.js Core Web Vitals and TypeScript presets, ESLint Stylistic and JSX accessibility rules. Stylelint and stylelint-order check CSS. Use a supported Node.js version for Stylelint 18 (22.22.2+, 24.15.0+ or 26+ within those release lines).
- Jest runs tests in jsdom. React Testing Library exercises components and jest-dom provides DOM assertions.
- Use pnpm for packages and scripts. Keep this file up to date whenever the project adopts a technology or changes its coding standards.

## Engineering standards

- Whenever the developer explicitly corrects your work and the correction applies to future tasks, add or update a lint rule or regression test to catch the same mistake whenever it can be detected reliably.
- Use named exports for shared components, functions, hooks, constants, types, interfaces and other reusable code. Keep implementation details private. Use a default export only when a framework or tool requires it, such as a Next.js page, layout or configuration entry point.
- Alphabetise object keys, type and interface members, destructured properties, JSX props, HTML attributes and CSS properties by name within each block. Preserve meaningful order, including spreads, overrides, CSS fallbacks and shorthand dependencies. Keep CSS selectors and ordered data in their intended sequence.
- In TypeScript and TSX, explicitly annotate variables (including objects and arrays), function and method parameters, return types, callbacks, component props and class fields. Use precise types such as `ReactElement`, `Metadata` and `void` where appropriate. Reuse existing types and avoid `any` or type assertions to bypass checks.
- Use single quotes for JavaScript and TypeScript strings, including imports, configuration, tests and expressions inside JSX or TSX. Use template literals for interpolation or multiline strings. Double quotes are acceptable in HTML, JSX and TSX markup attributes, and CSS. Write straight apostrophes directly in JSX text, as in `What's next?`.
- For UI work, consult the mockups, palette and design guide in `docs/private/design/` when available.
- When EasyDayOut's guidance leaves an accessibility, design or styling decision unclear, use the sibling portfolio project at `../portfolio-v2.0/frontend/src/` as a reference when available.
- Before proposing or editing code, read the current implementation and nearby UI, hooks, utilities and API patterns. For each ticket requirement, identify what needs to change and how to verify it.
- Check the component index if one exists. Search by behaviour as well as by name before adding a component, hook, utility or service. Read the likely matches and their callers, then reuse an implementation that meets the requirement.
- Limit the change to what the task requires. Leave unrelated bugs, restructuring, modernisation and formatting alone. Follow the architecture, conventions and instructions for the part of the application you are changing.
- Keep routine changes straightforward. Avoid extra branches, deep nesting and layers that make behaviour difficult to trace, test or debug. For larger changes, review responsibilities and dependencies more closely. Apply SOLID principles such as separating responsibilities, narrowing interfaces or injecting dependencies only to solve a concrete coupling, testing or extension problem.
- Preserve contracts for existing callers. Change accepted inputs, required or optional parameters and return behaviour only when the approved requirements call for it.
- Use names and control flow to explain routine behaviour in source and tests. Don't add any comments on the code.
- Check typical input sizes and request volume. Avoid duplicate API calls, repeated expensive work and needless allocations. Base further optimisation on measurements or a specific scaling risk, and preserve observable behaviour.
- Treat web performance and WCAG 2.2 Level AA accessibility as requirements. Check affected pages for loading and interaction regressions, keyboard access, focus behaviour, accessible names and contrast.

### Tailwind-first styling

- Match the portfolio's rendered control sizes using the shared button border (0.0625rem), focus width and offset (0.125rem each). Use the shared padded link style to leave space around text and logos. Check that focus rings stay visible without touching adjacent controls, clipping or shifting the layout.
- Use `rem` for lengths instead of `px`, including borders, radii, outlines and offsets. Keep the browser's root font size. Use fluid units for responsive layouts and reserve pixel units for unavoidable technical requirements. Check reflow with enlarged browser text.
- Use the semantic colours from `docs/private/design/palette.json` through the shared theme. Reuse the control radius and focus treatment. Buttons must invert background and text colours on hover and keyboard focus, with a 0.15s ease-in-out transition that respects reduced motion.
- Use Tailwind CSS 4 utilities in JSX for layout, spacing, typography, colours, responsive behaviour and interaction states. Prefer existing utilities and theme tokens. Reserve arbitrary values for one-off measurements without a suitable token.
- Define shared design tokens in the `@theme` block in `src/app/globals.css`. Keep other global CSS limited to document defaults, shared accessibility rules and necessary third-party overrides.
- Keep utility names statically visible to Tailwind. Reuse repeated patterns through components or named class constants. Use scoped CSS Modules for complex component styles or animations when utilities would obscure the behaviour.

## Definition of done

All applicable criteria below must be satisfied before a task can be considered done. If a required check fails, is skipped or cannot run, report the blocker and leave the task open.

### Code quality and linting

- Write text files with LF on Windows and macOS, except for `.bat` and `.cmd` files which use CRLF. Follow `.gitattributes` and `.editorconfig`. Check line endings in changed files before handoff, especially after using tools that default to platform line endings.
- Confirm scripts in `package.json` before running them. For code changes, run the applicable checks with `pnpm run lint`, `pnpm run test` and `pnpm run build`. Use `pnpm run test:watch` for iterative Jest testing.
- Match surrounding formatting and follow the repository's lint and formatting configuration. Check affected user journeys manually where needed.
- Investigate failures enough to distinguish regressions from existing problems. Report what you ran, the results, skipped checks, limitations and unresolved failures. Say when no automated tests cover the change. Keep unrelated fixes out of scope.
- Run `pnpm run lint` on the final changes. It runs ESLint, Stylelint and the repository line-ending check. Report the result. Lint must pass without warnings. Do not weaken or disable rules to obtain a passing result.
- ESLint checks named exports, explicit TypeScript annotations, alphabetical ordering, quotes, comments, common accessibility issues, Tailwind utilities and skipped or focused tests. Stylelint checks declaration and theme token order, colour usage, units, root sizing and outline removal. When available, the private palette is checked against the global theme. Browser and keyboard checks are still required for UI changes.

### Automated testing

- Run `pnpm run test:lint` when changing lint rules or configuration. Add regression cases in `lint/checks.mjs` for both violations and permitted exceptions.
- Review existing coverage against the acceptance criteria. Add or update focused unit tests for new or changed behaviour, likely edge cases and bug regressions where coverage is missing. Avoid duplicating tests or asserting implementation details.
- When no new unit tests are needed, briefly explain why in the handoff. Existing coverage may be sufficient, or the change may be purely visual or documentation-only.
- Run all relevant tests on the final implementation, including existing tests for affected callers and shared components. This applies even when no new tests are needed. Report the commands and results.
- All relevant tests must pass. Do not weaken or disable tests to obtain a passing result.

### Visual verification (UI tasks only)

1. Identify the relevant mockup, design guide and acceptance criteria. Follow the developer's latest instructions for intentional differences. Flag unresolved conflicts before implementing the affected detail.
2. Run the app and capture browser screenshots of the final result at the mockup's viewport size and at a mobile width. If no mockup is available, use 1440 × 900 and 375 × 812 CSS pixels. Check 320px for reflow. Verify the actual viewport dimensions and capture any changed interaction states.
3. Open the screenshots and compare them side by side with the reference. Check typography, element sizes, spacing, alignment, artwork cropping, colours and visible controls. Measure questionable differences using browser layout or computed styles. Without a mockup, compare against the acceptance criteria and surrounding UI.
4. Fix discrepancies within scope, then recapture and inspect the affected views after the last change. Continue to test keyboard behaviour and accessibility separately.
5. Save screenshots in `docs/private/verification/<task-number>/` with the view, state and viewport in each filename. Use safe test data. Link the final screenshots in the handoff, name the reference and report intentional differences or deferred features.

If screenshots cannot be captured or inspected, or an in-scope mismatch remains unresolved, report the blocker and leave visual verification incomplete. Do not describe the task as ready.

## Developer permission

- Never install dependencies, including those already listed in the project, without the developer's explicit permission.
- Never perform any Git operation without the developer's explicit permission. This includes read-only commands, staging, commits and pushes.
- Before starting a task, create and switch to `feature/<task-number>` (e.g. `feature/123`). Reuse the branch if it already exists. Ask for the task number if unknown. The developer explicitly authorises creating and switching to this branch.

## Package management and security

- Use pnpm exclusively. Follow the packageManager version in package.json.
- When the developer authorises a commit with dependency changes, include pnpm-lock.yaml. Use `pnpm install --frozen-lockfile` for authorised CI installs.
- Get approval before introducing dependencies or bypassing the minimum release age.
- Review dependency build scripts before approving them.
- Run `pnpm audit` after dependency changes.
- Never commit secrets or environment files.

## Notion tasks

- Use Notion MCP only for EasyDayOut tasks. Create or update tasks only on explicit request.
- For Notion requests, look up the database URL under "Notion backlog conventions" in `docs/private/easydayout-context.md`. If the file or URL is missing, ask the developer for the URL. No private files are required for development.
- Check that database for duplicates before creating a task. Include a clear title, description and testable acceptance criteria.
- Keep source code, technical documentation and implementation plans in this repository. Never save memories, conversations or source code to Notion.
