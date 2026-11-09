---
name: design-system
description: Design system - tokens, palette, typography, UiButton/UiIcon/UiDialog/UiTag primitives and icons. Use when building UI, choosing colors or fonts, adding an icon, or touching app/components/ui, app/utils/icons.ts or tokens.css.
---

# Design System

> A calm single-column engineer portfolio: neutral grayscale, Geist for text, Geist Mono only for numbers and dates, one blue accent, hairline rows and no cards, eyebrows or section numbers.

## Key files

- `app/assets/styles/tokens.css` - all tokens
- `app/components/ui/UiButton.vue`, `UiIcon.vue`, `UiDialog.vue`, `UiTag.vue` - primitives
- `app/utils/icons.ts` - `IconName` type and `iconPaths` (inline SVG path data)
- `nuxt.config.ts` - `fonts` section (Geist 400/500/600, Geist Mono 400/500) and `components: [{ path: "~/components", pathPrefix: false }]`

## Tokens

```css
:root {
  --paper: #fcfcfb;
  --ink: #111113;
  --muted: #5f5f67;
  --rule: rgba(17, 17, 19, 0.1);
  --accent: #2457d6;
  --signal: #0f8a7e;
  --leaf: #7a6a1f;
  --on-accent: #ffffff;
  --canvas: #f4f4f2;

  --font-sans: 'Geist', ui-sans-serif, 'Segoe UI', sans-serif;
  --font-serif: var(--font-sans);
  --font-mono: 'Geist Mono', ui-monospace, 'Cascadia Code', Consolas, monospace;

  --page-max-width: 1200px;
  --column: 42rem;
  --wide: 60rem;
  --reading-width: 68ch;
  --gutter: clamp(1.25rem, 4vw, 2rem);
  --section-gap: clamp(3.5rem, 8vw, 5.5rem);
  --nav-height: 3.75rem;

  --radius-sm: 6px;
  --radius-md: 10px;

  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --transition-fast: 160ms var(--ease-out);
  --transition-base: 280ms var(--ease-out);

  --ink-2: color-mix(in srgb, var(--ink) 2%, transparent);
  --ink-5: color-mix(in srgb, var(--ink) 5%, transparent);
  --ink-10: color-mix(in srgb, var(--ink) 10%, transparent);
  --ink-35: color-mix(in srgb, var(--ink) 35%, transparent);
}

html.dark {
  --paper: #0b0b0c;
  --ink: #ececee;
  --muted: #a0a0a8;
  --rule: rgba(236, 236, 238, 0.1);
  --accent: #7aa2ff;
  --signal: #4cc3b3;
  --leaf: #c9b75a;
  --on-accent: #0b0b0c;
  --canvas: #111113;
}
```

`--canvas` is the backdrop of the embedding space frame. `--font-serif`, `--font-display` and `--font-body` are aliases of `--font-sans`. The `.num` class applies Geist Mono with tabular numerals and is the only use of mono in the UI.

Legacy aliases used by the blog and Markdown styles: `--font-display`, `--font-body`, `--text-primary`, `--text-main`, `--text-subtle`, `--line-soft`, `--line-strong`, `--surface-faint`, `--surface-mild`, `--bg-elevated`, `--bg-soft`, `--bg-muted`, `--link`, `--link-hover`, `--radius-lg`, `--shell-padding` and the `--md-*` set.

Cluster colors of the embedding space: agents `--accent`, rag `--ink`, ml `--signal`, fullstack `--leaf`.

## Primitives

### UiButton

```vue
<UiButton variant="solid" :to="localePath('/work')">{{ t('home.work.all') }}</UiButton>
<UiButton variant="outline" size="sm" href="https://github.com/daiv05">GitHub</UiButton>
<UiButton variant="ghost" size="sm" icon-only :aria-label="t('navigation.open')" @click="open = !open">
  <UiIcon name="menu" :size="20" />
</UiButton>
```

Props: `variant?: 'solid' | 'outline' | 'ghost'` (default `outline`), `size?: 'sm' | 'md'` (default `md`), `to?: RouteLocationRaw` (renders `NuxtLink`), `href?: string` (renders `<a>`; external `http(s)` links get `target="_blank"` and `rel="noopener"`), `type?: 'button' | 'submit'` (default `button`), `iconOnly?: boolean`, `ariaLabel?: string`, `disabled?: boolean`. Without `to` or `href` it renders a `<button>`.

### UiIcon

```vue
<UiIcon name="arrow-right" :size="18" />
```

Props: `name: IconName`, `size?: number` (default 18). Renders an `aria-hidden` 24x24 SVG filled with `currentColor`.

### UiDialog

```vue
<UiDialog v-model:open="viewer.open" :label="viewer.alt">
  <img :src="viewer.src" :alt="viewer.alt" />
</UiDialog>
```

Props: `open: boolean`, `label: string`; emits `update:open`. Wraps a native `<dialog>` opened with `showModal()`; Escape and backdrop click emit `update:open` with `false`.

### UiTag

```vue
<UiTag v-for="tag in project.tags" :key="tag">{{ tag }}</UiTag>
```

Bordered label primitive (`--rule` border, `--radius-sm`); no props. The home and work pages do not use it.

## Icons

`IconName` in `app/utils/icons.ts`: `github`, `linkedin`, `mail`, `arrow-right`, `arrow-up-right`, `arrow-up`, `arrow-left`, `menu`, `close`, `sun`, `moon`, `translate`, `zoom-in`, `zoom-out`, `restore`, `download`, `folder`, `book`, `search`, `database`.

Adding an icon: extend the `IconName` union and add its 24x24 path string to `iconPaths`.

## Restrictions

- Do not use generic fonts (Inter, Roboto, Arial, system-ui) or purple gradients; text is Geist and numbers and dates use Geist Mono through `.num`
- Use `--accent` for the primary action and accents; use `--signal` and `--leaf` only as cluster or data colors
- Do not hardcode colors; both themes must work from the tokens
- Do not add an icon library; icons are inline paths in `icons.ts`
- Do not use native `<button>` or `<a>` for styled actions when `UiButton` fits
- Do not use mono for uppercase tracked labels, eyebrows or section numbers
- Do not wrap rows in cards; use hairline `.row-list` rows
- Keep radii at `--radius-sm` and `--radius-md`
- Always pass `ariaLabel` to icon-only buttons
