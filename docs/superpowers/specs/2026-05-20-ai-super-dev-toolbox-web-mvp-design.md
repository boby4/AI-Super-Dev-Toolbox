# AI Super Dev Toolbox Web MVP Design

Date: 2026-05-20

## Goal

Create the first pure Web version of AI Super Dev Toolbox: a deployable SaaS-style Vue application foundation that can later host independent AI tool modules.

This first version focuses on a minimal but production-oriented Web shell, not a full product suite. It must be easy to run locally, deploy to Vercel, and extend module by module.

## Scope

The Web MVP includes:

- Vue 3, Vite, TypeScript application scaffold.
- Pinia and Vue Router using `createWebHistory`.
- Dark SaaS workspace layout with left navigation, top AI command bar, main work area, and right AI result panel.
- Central design tokens with CSS variables for color, spacing, radius, shadow, and motion.
- TailwindCSS, UnoCSS, Element Plus, and lucide-vue-next setup.
- Modular `src/modules` structure with an initial dashboard module and room for future tools.
- Lightweight AI Provider abstraction with `generateText`, `generateCode`, and `generateImage`.
- Prompt System for reusable prompt definitions and variable rendering.
- Mock AI adapter for local Web-only development without exposing real API keys.
- Deployment files: `vercel.json`, `.env.example`, `README.md`, and `deploy.md`.

## Non-Goals

This version does not include:

- Electron runtime, preload scripts, desktop packaging, or IPC.
- Real server-side AI key handling.
- User authentication, billing, teams, or persistence backend.
- Full implementations of tools such as SQL CRUD, PPT generator, poster generator, or web-to-app.
- Monaco Editor integration on the first screen.

Electron can be added later as a separate phase that shares the Web UI and store without introducing Node APIs into browser code.

## Architecture

The project uses a Web-first structure:

```text
src/
  app/
    layouts/
    router/
    store/
    styles/
  components/
    common/
    feedback/
  modules/
    dashboard/
      components/
      pages/
      hooks/
      services/
      store/
      prompts/
      types/
  services/
    ai-provider/
    prompt-system/
  types/
```

The `app` folder owns shell-level concerns: layout, router, global styles, and root store setup. The `modules` folder owns feature modules. Shared AI and prompt infrastructure lives in `src/services` so future modules can depend on a stable contract without coupling to a vendor.

## UI Design

The first screen is the actual workspace, not a marketing landing page.

The layout contains:

- Left sidebar: product name, module navigation, status area.
- Top command bar: compact AI command input and context actions.
- Main work area: dashboard content and module entry cards.
- Right result panel: AI output preview, history placeholder, and empty/loading/error states.

The default theme is dark. Colors are defined through CSS variables matching the constitution's palette:

- Primary: `#7C3AED`, `#8B5CF6`
- Background: `#0B1020`, `#111827`, `#18181B`
- Text: `#FFFFFF`, `#A1A1AA`

Cards use translucent backgrounds, borders, blur, hover feedback, and 200ms to 300ms transitions. UI components should remain restrained and work-focused, with dense but readable SaaS composition.

## Routing

Vue Router uses `createWebHistory`.

Initial routes:

- `/` redirects to `/dashboard`.
- `/dashboard` loads the dashboard module.

Future tool modules should register routes through a small route manifest pattern, keeping each module independent.

`vercel.json` rewrites all paths to `/index.html` to support SPA refreshes.

## State

Pinia stores should be small and scoped.

Initial stores:

- App shell store: sidebar collapsed state, active module metadata.
- AI workspace store: current prompt input, latest mock result, loading state, error state.

Module-level stores remain inside each module.

## AI Provider

The AI Provider is a browser-safe abstraction:

```ts
generateText(input)
generateCode(input)
generateImage(input)
```

The first implementation uses a mock adapter that returns deterministic local responses. The interface supports provider metadata such as `openai`, `claude`, and `deepseek`, but real API calls are not made from the browser in this phase.

This avoids leaking sensitive keys through `VITE_*` variables. A later backend or edge-function phase can add secure provider execution.

## Prompt System

The Prompt System owns reusable prompt templates and variable rendering.

It supports:

- Prompt template id, title, description, and category.
- Template variables such as `{task}` and `{language}`.
- Rendered prompt output for AI Provider calls.

The dashboard can use one default command prompt to demonstrate the flow without binding to a real model.

## Error And Loading States

The UI includes reusable feedback components for:

- Loading
- Empty state
- Error state

AI actions should set loading state, then render a mock result or user-friendly error. No bare `console.error` handling is considered sufficient for user-facing flows.

## Deployment

The project must produce:

- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `vercel.json`
- `.env.example`
- `README.md`
- `deploy.md`

Required commands:

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

The Vercel deployment path is:

```bash
vercel --prod
```

## Testing And Verification

Minimum verification for the MVP:

- TypeScript build passes.
- Vite production build passes.
- App opens locally in the browser.
- `/dashboard` route refreshes without app-level routing failure in preview mode.

Visual verification should check desktop widths around 1280, 1440, and 1920. The first implementation only needs tablet-compatible responsiveness, not phone-first layouts.

## Risks

- Including TailwindCSS and UnoCSS together can create overlapping styling patterns. Mitigation: use CSS variables for tokens and keep utility usage restrained.
- Real AI API calls from the browser would expose keys. Mitigation: mock adapter only in this phase.
- A broad module list can tempt premature scaffolding. Mitigation: create one dashboard module and define the module folder pattern without filling every future module.
- UI polish can expand scope. Mitigation: ship a clean, consistent workspace first, then improve module-specific experiences later.

## Acceptance Criteria

The Web MVP is accepted when:

- The app can be installed, run, built, and previewed using documented pnpm commands.
- The first viewport is a working SaaS workspace shell.
- The router, Pinia setup, theme tokens, AI provider abstraction, and prompt system exist and are typed.
- Vercel SPA rewrites are configured.
- No Electron runtime code is created.
- No real API key is required for local use.
