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
- Tailwind CSS 4 handles styling. ESLint uses the Next.js Core Web Vitals and TypeScript presets.
- Jest runs tests in jsdom. React Testing Library exercises components and jest-dom provides DOM assertions.
- Use pnpm for packages and scripts. Keep this file up to date whenever the project adopts a technology or changes its coding standards.

## Engineering standards

- For UI work, consult the mockups, palette and design guide in `docs/private/design/` when available.
- Before proposing or editing code, read the current implementation and nearby UI, hooks, utilities and API patterns. For each ticket requirement, identify what needs to change and how to verify it.
- Check the component index if one exists. Search by behaviour as well as by name before adding a component, hook, utility or service. Read the likely matches and their callers, then reuse an implementation that meets the requirement.
- Limit the change to what the task requires. Leave unrelated bugs, restructuring, modernisation and formatting alone. Follow the architecture, conventions and instructions for the part of the application you are changing.
- Keep routine changes straightforward. Avoid extra branches, deep nesting and layers that make behaviour difficult to trace, test or debug. For larger changes, review responsibilities and dependencies more closely. Apply SOLID principles such as separating responsibilities, narrowing interfaces or injecting dependencies only to solve a concrete coupling, testing or extension problem.
- Preserve contracts for existing callers. Change accepted inputs, required or optional parameters and return behaviour only when the approved requirements call for it.
- Use names and control flow to explain routine behaviour in source and tests. Reserve comments for context the code cannot convey, such as a business constraint, compatibility decision, safety requirement or design rationale. Avoid narrating adjacent code. Update or remove stale comments when behaviour changes.
- Check typical input sizes and request volume. Avoid duplicate API calls, repeated expensive work and needless allocations. Base further optimisation on measurements or a specific scaling risk, and preserve observable behaviour.
- Treat web performance and WCAG 2.2 Level AA accessibility as requirements. Check affected pages for loading and interaction regressions, keyboard access, focus behaviour, accessible names and contrast.
- Write focused unit tests alongside implementation. Cover important behaviour and likely edge cases without duplicating coverage or tying tests to implementation details.

## Build, test and verify

- Confirm scripts in `package.json` before running them. For code changes, run the applicable checks with `pnpm run lint`, `pnpm run test` and `pnpm run build`. Use `pnpm run test:watch` for iterative Jest testing.
- Match surrounding formatting and follow the repository's lint and formatting configuration. Check affected user journeys manually where needed.
- Investigate failures enough to distinguish regressions from existing problems. Report what you ran, the results, skipped checks, limitations and unresolved failures. Say when no automated tests cover the change. Keep unrelated fixes out of scope.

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

- Use Notion MCP only for Easy Day Out tasks. Create or update tasks only on explicit request.
- For Notion requests, look up the database URL under "Notion backlog conventions" in `docs/private/easydayout-context.md`. If the file or URL is missing, ask the developer for the URL. No private files are required for development.
- Check that database for duplicates before creating a task. Include a clear title, description and testable acceptance criteria.
- Keep source code, technical documentation and implementation plans in this repository. Never save memories, conversations or source code to Notion.
