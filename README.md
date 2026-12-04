# Bigotté — Cuenca preview

Spanish T0 website proposal for the Río Plaza location of Bigotté Barbershop & Lounge. Content and verified public contacts are in `apps/web/content/es-EC/site.json`; no booking data is stored or submitted by this site.

The segment catalogue recipe is **barbearia/v2 — Agenda sem atrito**. The user supplied [Barber Elite by Najmul islam](https://dribbble.com/shots/26703773-Barber-Elite-Premium-Barbershop-Website-Design). The art-direction snapshot records the observed portrait/proof composition and proposed adaptations. Exact colors, fonts, style and defined motion values come from the saved UI/UX Pro Max output.

## Run and build

```bash
pnpm install
pnpm changelog
pnpm build
node scripts/serve-static.mjs apps/web/out 38510 /bigotte-cuenca
node scripts/serve-static.mjs apps/docs/out 38511 /bigotte-cuenca/docs
```

Web: `http://127.0.0.1:38510/bigotte-cuenca/`. Docs: `http://127.0.0.1:38511/bigotte-cuenca/docs/`.

## Architecture and configuration

Next.js static exports, Tailwind theme in `packages/config-tailwind`, reusable elements in `packages/design-system`. The CMS adapter and config manager are selected by the content factory. Shift keys: `CONFIG_PROVIDER=json|env`, `infra.config.provider=json`, `infra.cms.provider=json`, `infra.cms.json.locale=es-EC`. Public paths are resolved from each app's `config/default.json`.

Required checks: build/export, direct responsive/functional inspection, motion/reduced-motion review and Lighthouse. Tests, lint, coverage and Storybook are disabled in `config/workflow.json`.

## Media and publication

Pexels photos by Alexandre Saraiva Carniato and Antoni Shkraba are illustrative; they do not depict Bigotté's staff, premises or work. The hero stock portrait has a transparent background extracted with built-in imagegen. Manifest and edit prompt: `design-assets/media-manifest.json`. Fonts Outfit and Work Sans are locally hosted under SIL OFL; licenses are included.

Initial preview: <https://freela-mgmt.github.io/bigotte-cuenca/>. Public source repository under `freela-mgmt`; raw research and commercial outreach stay outside this repository. The preview is noindex. Its WhatsApp, telephone and Maps links are real; no API, Firebase project, analytics or form is configured.
