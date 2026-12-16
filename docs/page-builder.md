# Page builder (`sections`)

Pages are built from a fixed **hero** followed by an ordered list of **blocks** in a `sections`
field. Each block is one full-width band on the page with its own background and optional
waves. Editors add, remove and reorder blocks in Studio; the web app renders them in order.

```
Studio schema            GROQ query              Typegen                    Web
─────────────            ──────────              ───────                    ───
sections[]          →    sectionsFields     →    SERVICE_QUERY_RESULT  →    <PageBuilder>
  └ <block>                (shapes data)          (TypeScript types)          └ <Section>  (background, waves)
     ├ own fields                                                                └ <Block>  (content only)
     └ settings
```

## What should be a block?

A block is **a whole band with its own background**, that a page could have **zero or more
times**, whose **position is a content decision**. If any of those is false, it is not a block:

| Kind                  | Examples                                    | Where it lives                         |
| --------------------- | ------------------------------------------- | -------------------------------------- |
| UI primitives         | `Button`, `Link`, `Chip`                    | Code only (`web/components/ui`)        |
| Fixed page structure  | Hero, header, footer, SEO                   | A field on the document, or the layout |
| Content inside a band | One FAQ item, one pricing card              | Fields of the block that contains it   |
| **Blocks**            | Image + text, banner, FAQ, stats, card grid | The `sections` list                    |

Add a block when a design needs it, not in advance: each one is a schema, a projection, a
component and stories, and an unused block clutters the editor's "Add item" menu.

## The pieces

| Piece                                    | File                                                                                                                        |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Section settings (background, waves)     | [`studio/schemaTypes/objects/section-settings.ts`](../studio/schemaTypes/objects/section-settings.ts)                       |
| Block helper (adds `settings` + preview) | [`studio/schemaTypes/objects/blocks/define-section-block.ts`](../studio/schemaTypes/objects/blocks/define-section-block.ts) |
| Block list + `sections` field            | [`studio/schemaTypes/objects/blocks/index.ts`](../studio/schemaTypes/objects/blocks/index.ts)                               |
| Block schemas                            | `studio/schemaTypes/objects/blocks/<block>.ts`                                                                              |
| Query projections                        | [`web/sanity/queries.ts`](../web/sanity/queries.ts) (`sectionsFields`, `<block>Fields`)                                     |
| Block types for components               | [`web/components/page-builder/types.ts`](../web/components/page-builder/types.ts) (`BlockOf<"…">`)                          |
| Renderer + component map                 | [`web/components/page-builder/PageBuilder.tsx`](../web/components/page-builder/PageBuilder.tsx)                             |
| Block components                         | `web/components/blocks/<block>/<Block>.tsx`                                                                                 |
| Story sample data                        | [`web/components/page-builder/fixtures.ts`](../web/components/page-builder/fixtures.ts)                                     |

Existing block to copy from: **`mediaText`** (image + text):
[schema](../studio/schemaTypes/objects/blocks/media-text.ts),
[component](../web/components/blocks/media-text/MediaText.tsx),
[stories](../web/components/blocks/media-text/MediaText.stories.tsx).

## Adding a block, step by step

The example below adds a `banner` block (heading, text, buttons). Swap the names for yours.

### 1. Schema: define the block

Create `studio/schemaTypes/objects/blocks/banner.ts` with `defineSectionBlock`. Write **only the
block's own fields**: the helper adds the `settings` field (background, top and bottom wave)
and the list preview for you.

```ts
import { defineArrayMember, defineField } from "sanity";
import { BulbOutlineIcon } from "@sanity/icons/BulbOutline";
import { defineSectionBlock } from "./define-section-block";

export const banner = defineSectionBlock({
  name: "banner",
  title: "Banner",
  icon: BulbOutlineIcon,
  fields: [
    defineField({ name: "heading", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "text", type: "text", rows: 2 }),
    defineField({
      name: "links",
      title: "Buttons",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
      validation: (rule) => rule.max(2),
    }),
  ],
  // Which fields the Studio list shows; the section settings are appended automatically.
  preview: { title: "heading" },
});
```

Tips:

- Reuse existing types: `accessibleImage` for images, `blockContent` for rich text, `link` for
  buttons.
- For a heading with rich text, spread the shared fields from
  [`objects/text-content.ts`](../studio/schemaTypes/objects/text-content.ts) instead of
  writing them: `...defineHeadingBodyFields()` (heading, body, alignment) or
  `...defineTextContentFields()` (the same plus up to two buttons). Project them with
  `${headingBodyFields}` / `${textContentFields}` and render them with `<HeadingBody content={block} />`
  / `<TextContent content={block} />` from `web/components/sanity/text-content`. `mediaText` and
  the hero use these.
- For a choice the code acts on (a layout, alignment, columns), use a `string` with
  `options.list` and `layout: "radio"`, plus an `initialValue`. Typegen turns the list into a
  union type.

### 2. Schema: register it

Add it to `sectionBlocks` in
[`studio/schemaTypes/objects/blocks/index.ts`](../studio/schemaTypes/objects/blocks/index.ts):

```ts
import { banner } from "./banner";

export const sectionBlocks = [mediaText, banner];
```

That one line both registers the type with Studio (`schemaTypes/index.ts` spreads
`...sectionBlocks`) and allows it in every `sections` field (`defineSectionsField` builds its
`of` list from `sectionBlocks`).

Check the schema: `cd studio && npx sanity schema validate`.

### 3. Query: project its fields

In [`web/sanity/queries.ts`](../web/sanity/queries.ts), add a projection next to
`mediaTextFields`, reusing the shared ones (`imageFields`, `linkFields`, `blockContentFields`):

```ts
const bannerFields = `
  heading,
  text,
  links[] { ${linkFields} }
`;
```

Then add one line to `sectionsFields`:

```groq
sections[]{
  _key,
  _type,
  settings { background, top, bottom },
  _type == "mediaText" => { ${mediaTextFields} },
  _type == "banner" => { ${bannerFields} }
}
```

Don't project `settings`, `_key` or `_type` again: they are already projected once for every
block.

### 4. Types: regenerate

```bash
pnpm typegen        # from the repo root
pnpm typecheck
```

Typecheck now **fails in `PageBuilder.tsx`**: `blockComponents` is missing a `banner` entry.
That's expected: the map's type requires a component for every block type, so a block can't
be forgotten.

### 5. Component: render the content

Create `web/components/blocks/banner/Banner.tsx`. Rules:

- **Props are `{ block: BlockOf<"banner"> }`** from `@/components/page-builder/types`. The type
  comes from the query, so schema changes flow through typegen into the component.
- **Content only.** Don't wrap it in `Section`, and don't set a background, page width or
  vertical padding: `PageBuilder` wraps every block in a `Section` that does all of that.
- **Don't set the text colour.** It inherits from the `Section`, so the same block reads on navy
  and on white.
- **`stegaClean()` every string your code decides with** (layout options, alignment, button
  `variant`). In Presentation those strings carry hidden characters and wouldn't match. Don't
  clean text you only display: the hidden characters are what make it click-to-edit.
- Headings are `<h2>` (the hero owns the page's `<h1>`).
- Images: `next/image` with `urlFor()`, `fill` inside a box with an `aspect-*` class, a matching
  `urlFor(...).width().height()` crop and a `sizes` attribute. No `preload` (blocks sit below the
  fold).

```tsx
import { stegaClean } from "@sanity/client/stega";
import type { BlockOf } from "@/components/page-builder/types";
import { Link } from "@/components/ui/link/Link";

export function Banner({ block }: { block: BlockOf<"banner"> }) {
  const { heading, text, links } = block;
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      {heading && <h2 className="text-2xl font-semibold md:text-3xl">{heading}</h2>}
      {text && <p className="max-w-2xl">{text}</p>}
      {links?.length ? (
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {links.map((link) =>
            link.href ? (
              <Link
                key={link._key}
                href={link.href}
                variant={stegaClean(link.variant) ?? "primary"}
              >
                {link.label}
              </Link>
            ) : null,
          )}
        </div>
      ) : null}
    </div>
  );
}
```

### 6. Component: add it to the map

In [`web/components/page-builder/PageBuilder.tsx`](../web/components/page-builder/PageBuilder.tsx):

```ts
const blockComponents: { [T in SectionBlockType]: ComponentType<{ block: BlockOf<T> }> } = {
  mediaText: MediaText,
  banner: Banner,
};
```

`pnpm typecheck` passes again. Nothing else in `PageBuilder` or the pages changes.

### 7. Stories

Every block gets stories (see `web/AGENTS.md`). Copy
[`MediaText.stories.tsx`](../web/components/blocks/media-text/MediaText.stories.tsx):

- Wrap stories in a `Section` decorator (the block has no background of its own), on navy and
  on white.
- One story per state: with and without optional fields, each option value, empty or
  unfinished content (a button with no `href` is skipped, not broken).
- Put sample data in [`fixtures.ts`](../web/components/page-builder/fixtures.ts), typed from the
  plain query result, and use `paragraph()` for rich text and `sampleImage` for images.

```bash
cd web && npx storybook tools test run --changed
```

### 8. Ship it

```bash
pnpm --filter studio exec sanity deploy   # the hosted Studio gets the new block
```

Then in Studio: open a page, add the block under **Sections**, open its **Section** panel to
pick the background and waves, and check it in **Presentation**.

## Checklist

- [ ] `studio/schemaTypes/objects/blocks/<block>.ts` with `defineSectionBlock`
- [ ] Added to `sectionBlocks` in `studio/schemaTypes/objects/blocks/index.ts`
- [ ] `<block>Fields` projection and a `_type == "<block>"` line in `sectionsFields`
- [ ] `pnpm typegen`
- [ ] `web/components/blocks/<block>/<Block>.tsx` taking `BlockOf<"<block>">`, content only
- [ ] Entry in `blockComponents` in `PageBuilder.tsx`
- [ ] Stories, and `npx storybook tools test run --changed` passes
- [ ] `pnpm typecheck` and `pnpm lint` pass
- [ ] Studio deployed

## Section settings: how backgrounds and waves work

- Editors choose per block: **background** (White, Navy, Steel blue, Cream) and **top / bottom
  edge** (None, Wave left, Wave right). New blocks default to white and flat.
- The stored values match `surfaces` in `web/lib/styles.ts`. To offer another background, add it
  to `surfaces` first, then to the `background` options in `section-settings.ts`.
- A wave is drawn **in the block's own colour**, above (top) or below (bottom) it. So the navy
  band draws the waves into the white around it; white bands stay flat.
- The wave sits on its neighbour: `PageBuilder` passes the previous and next blocks'
  backgrounds to `Section` (`topBackdrop` / `bottomBackdrop`), which paints them behind the
  curve. So a steel blue band with a top wave, right after a navy one, curves over the navy
  rather than showing white. The first and last blocks have no neighbour, so the page shows.
- Studio stores `"none"`; `PageBuilder` turns it into `false` for `Section`. Settings are cleaned
  with `stegaClean` before use.
- The Studio list preview shows each block's settings, e.g. `Image + text · primary · ↑left
↓left`, so you can check the wave pattern without opening blocks.

## Using the page builder on another document

Add the field to the document's schema:

```ts
import { defineSectionsField } from "../objects/blocks";

fields: [
  defineField({ name: "hero", type: "hero", group: "content" }),
  defineSectionsField({ group: "content" }),
  // ...
],
```

Then add `${sectionsFields}` to that document's query, run `pnpm typegen`, and render
`<PageBuilder sections={data.sections} />` under the hero. `PageBuilder` and the block types
derive from `SERVICE_QUERY_RESULT`; all documents share `sectionsFields`, so the shape is the
same.
