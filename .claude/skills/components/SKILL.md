---
name: components
description: Auto-imported components - layout shell (SiteNav, SiteFooter), ui primitives, home sections, toggles, ImageViewer, content components - and the default/blog layouts. Use when using or creating components, layouts, or working with ContentRenderer.
---

# Components and Layouts

> Components are auto-imported with `pathPrefix: false`, so `app/components/home/HomeHero.vue` is used as `<HomeHero>`.

## Key files

- `app/components/*.vue` - shell and shared components
- `app/components/ui/` - primitives (see the `design-system` skill)
- `app/components/space/` - embedding space (see the `embedding-space` skill)
- `app/components/home/` - home page sections
- `app/components/content/` - Markdown components for `ContentRenderer`
- `app/layouts/default.vue`, `app/layouts/blog.vue`

## Shell components

- `SiteNav` - sticky header with the "David Deras" brand, links (`work`, `experience`, `writing`, `resources`), `LocaleToggle`, `ThemeToggle` and a mobile panel; no props. The `experience` link points to `/#experience`.
- `SiteFooter` - role, email, LinkedIn, GitHub and resources link from `contactInfo`; no props.
- `ScrollTopButton` - fixed button that calls `$lenis.scrollTo(0)` or `window.scrollTo`.
- `ThemeToggle` - ghost `UiButton` calling `appStore.toggleTheme()`; the icon renders inside `ClientOnly`.
- `LocaleToggle` - ghost `UiButton` linking to `switchLocalePath` of the other locale.
- `ImageViewer` - zoom, pan, reset, download and close overlay.
- `PostHeader` - blog article header.

```vue
<ScrollTopButton :threshold="300" />
<ImageViewer v-model="showImageViewer" :src="selectedImage.src" :alt="selectedImage.alt" />
<PostHeader
  :title="post.title"
  :date="post.date"
  :lastmod="post.lastmod"
  :author="post.author"
  :tags="post.tags"
  :image="post.image"
  :summary="post.summary"
/>
```

`ScrollTopButton` props: `threshold?: number` (default 500). `ImageViewer` props: `modelValue: boolean`, `src: string`, `alt: string`.

## Home sections

`HomeHero`, `HomeSpace`, `HomeWork` (anchor `#work`), `HomeExperience` (anchor `#experience`), `HomeWriting` (anchor `#writing`) and `HomeContact` (anchor `#contact`) take no props and read text from `home.*`. They are composed in `app/pages/index.vue`:

```vue
<HomeHero />
<HomeSpace />
<div class="column">
  <HomeWork />
  <HomeExperience />
  <HomeWriting />
  <HomeContact />
</div>
```

- `HomeHero` - the intro: name, role, two bio paragraphs and contact buttons (`UiButton` solid mail, ghost LinkedIn and GitHub). The first bio paragraph is plain text; the second uses `<i18n-t scope="global">` with a `#doctorMaiz` slot that renders a `.prose-link` to `/work/doctormaiz`.
- `HomeSpace` - `column-wide` block with the `EmbeddingSpace` frame (background `--canvas`, hairline border), the `home.space.title` heading with its caption, and `<QueryConsole autoplay />`.
- `HomeWork` - hairline `row-list` of featured projects (name, category, metric). Hovering or focusing a row sets `activeCluster` from `useEmbeddingSpace()` to the project's cluster so the canvas camera eases to it; leaving the list or blurring resets it to `null`.
- `HomeExperience`, `HomeWriting`, `HomeContact` - `.section` blocks with an `h2.section__title`, hairline rows and a `.section-more` link where relevant.
- `SectionHeading` - plain `h2` plus an optional note. Props: `title: string`, `note?: string`, `index?: string` (accepted but not rendered).

## Content components

Only work inside Markdown rendered by `<ContentRenderer>`.

```md
::table-of-contents
::

::mermaid-diagram{content="graph TD; A-->B; B-->C"}
::
```

`code-group` renders tabbed code blocks. `ProsePre` (Shiki highlighting with copy button), `ProseTable` and `ProseCode` are generated automatically from Markdown fences, tables and inline code.

## Layouts

```ts
definePageMeta({ layout: 'default' })
definePageMeta({ layout: 'blog' })
```

| Layout | Structure |
|--------|-----------|
| `default` | skip link, `SiteNav`, `<main id="main">`, `SiteFooter`, `ScrollTopButton`; pages place content in `.column` (42rem) or `.column-wide` (60rem) |
| `blog` | sticky header with brand and post count, back link, `LocaleToggle`, `ThemeToggle`, `<main id="main">` with a 900px container, `SiteFooter`, `ScrollTopButton`, `ImageViewer` |

Both layouts scroll on `window`. In `blog`, clicking an `img` inside `.markdown-body` (not inside a link) opens `ImageViewer`.

## Restrictions

- Do not import components manually; Nuxt auto-imports them by name without folder prefixes
- Do not give two components the same name in different folders
- `content/` components only work inside `<ContentRenderer :value="post" />`
- Use `UiButton`, `UiIcon`, `UiTag` and `UiDialog` instead of native styled controls
- Use `ClientOnly` or a `.client.vue` suffix for components that need `window`, `document` or WebGL
- Use `ImageViewer` once per layout
