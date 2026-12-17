# Topsite Website

Monorepo for the Topsite marketing site: a Next.js frontend and a standalone Sanity Studio,
managed with pnpm workspaces and Turborepo.

```
.
├── web/                 Next.js app (localhost:3000)
├── studio/              Sanity Studio, standalone (localhost:3333)
└── packages/
    ├── routes/          The site's URL map, shared by web and studio (@topsite/routes)
    └── tsconfig/        Shared TypeScript configs (@topsite/tsconfig)
```

Sanity project `gn40jzoy`, dataset `production`.

## Getting started

```bash
pnpm install
cp web/.env.example web/.env.local
pnpm dev            # web + studio together
```

## Commands (run from the repo root)

| Command                                      | What it does                                                   |
| -------------------------------------------- | -------------------------------------------------------------- |
| `pnpm dev`                                   | Run web and studio dev servers                                 |
| `pnpm dev:web` / `pnpm dev:studio`           | Run one app                                                    |
| `pnpm build`                                 | Build everything (cached by Turborepo)                         |
| `pnpm lint` / `pnpm typecheck` / `pnpm test` | Checks across all packages                                     |
| `pnpm typegen`                               | Extract the Studio schema and regenerate `web/sanity.types.ts` |
| `pnpm format`                                | Prettier across the repo                                       |

Target a single package with `--filter`, for example `pnpm --filter web storybook`.

## Sharing between packages

- **Dependency versions** live in the `catalog:` section of `pnpm-workspace.yaml`. Use
  `"catalog:"` as the version in a `package.json` to share one.
- **TypeScript** settings extend `@topsite/tsconfig/{nextjs,sanity-studio}.json`.
- **Formatting** uses the single root `.prettierrc`.
- **Routes**: which document type lives at which URL is defined once, in `packages/routes`.
  The web app resolves links with it and the Studio's Presentation tool uses it for previews.
  Adding a routed type means updating `ROUTES` and its GROQ in that file and adding the page
  under `web/app/`; `web/__tests__/routes.test.ts` fails until all three agree.
- **Content types**: the Studio schema is the source of truth. After changing a schema in
  `studio/schemaTypes` or a query in `web/sanity/queries.ts`, run `pnpm typegen`, and deploy
  the schema with `pnpm --filter studio exec sanity schemas deploy`.

## Content model

| Type       | Route              | Notes                           |
| ---------- | ------------------ | ------------------------------- |
| `homePage` | `/`                | Singleton (fixed ID `homePage`) |
| `service`  | `/services/[slug]` | All services share one template |

## Page builder

Pages are a fixed hero followed by a `sections` list of blocks (image + text, …), each its own
band with a background and optional waves. To add a new kind of block, follow
[docs/page-builder.md](docs/page-builder.md): it covers the schema, query, types, component,
stories and deploy, with a checklist.
