---
name: css-system
description: CSS tokens, global stylesheets and utility classes. Use when editing styles, working in app/assets/styles/*, writing <style scoped>, or touching colors, spacing, typography or dark mode.
---

# CSS System

> Global stylesheets and conventions. Token values and design rules live in the `design-system` skill.

## Key files

- `app/assets/styles/tokens.css` - design tokens (light on `:root`, dark on `html.dark`) and legacy aliases
- `app/assets/styles/reset.css` - box-sizing, body font and colors, headings, links, selection, scrollbar, reduced motion
- `app/assets/styles/layout.css` - `.page-frame`, `.page-frame-blog`, `.section-stack`, `.grid-duo`, `.sticky-panel`, plus the single-column system: `.column`, `.column-wide`, `.section`, `.section__title`, `.row-list`, `.prose-link`, `.num`, `.section-more`
- `app/assets/styles/components.css` - `.eyebrow`, `.section-title`, `.section-lead`, `.inline-meta`, `.plain-sheet`, `.list-rows`, `.chipline`, `.no-outline-button` (used by `resources` and the error page; home and work pages use the layout classes instead)
- `app/assets/styles/utilities.css` - `.text-muted`, `.mono`, and the `html.space-grab` and `html.space-grabbing` cursor rules for the embedding space
- `app/assets/styles/markdown.css` - styles for `.markdown-body`
- `app/assets/styles/global.css` - imports tokens, reset, layout, components, markdown and utilities in that order (the only global CSS in `nuxt.config.ts`)

## Usage

Pages are a single column with hairline rows and no cards:

```vue
<div class="column">
  <section class="section">
    <h2 class="section__title">{{ t('home.work.title') }}</h2>
    <ul class="row-list">
      <li><NuxtLink :to="to" class="project">...</NuxtLink></li>
    </ul>
    <NuxtLink :to="localePath('/work')" class="section-more">{{ t('home.work.all') }}</NuxtLink>
  </section>
</div>
```

- `.column` is `--column` (42rem) wide plus the gutter; `.column-wide` is `--wide` (60rem). Both are centered with horizontal `--gutter` padding.
- `.section` adds `--section-gap` top padding; `.section__title` is a 1.25rem, 600 weight heading.
- `.row-list` is a borderless list with a `--rule` hairline on top and under each `li`.
- `.prose-link` is an underlined inline link that turns `--accent` on hover.
- `.num` sets Geist Mono with tabular numerals for numbers and dates. Mono is never used for uppercase tracked labels.
- `.section-more` is the muted "see all" link with an arrow that shifts on hover.

Component-specific styles go in `<style scoped>` using the tokens.

## Dark mode

The theme class is applied to `<html>` through `useHead` in `app/app.vue`, so dark values are plain overrides under `html.dark`.

```css
html.dark {
  --paper: #0b0b0c;
  --ink: #ececee;
}
```

Components never branch on the theme in CSS; they only reference tokens.

## Restrictions

- Do not hardcode hex colors in components; use the tokens from `tokens.css`
- Do not add new global CSS files; import them from `global.css` only if they are genuinely global
- Do not use `--v-theme-*` variables or any UI-framework class; they do not exist
- Prefer the token names (`--ink`, `--rule`, `--accent`) over the legacy aliases (`--text-subtle`, `--line-soft`, `--md-*`) in new code
- Respect `prefers-reduced-motion`; `reset.css` already disables transitions and animations globally
