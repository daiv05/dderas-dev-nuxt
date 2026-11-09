<template>
  <article v-if="project" class="case column">
    <NuxtLink :to="localePath('/work')" class="case__back">
      <UiIcon name="arrow-left" :size="14" />
      {{ t('work.back') }}
    </NuxtLink>

    <header class="case__head">
      <h1 class="case__title">{{ copy.name }}</h1>
      <p class="case__lead">{{ copy.description }}</p>
    </header>

    <dl class="case__facts">
      <div class="case__fact">
        <dt>{{ t('work.client') }}</dt>
        <dd>{{ copy.client }}</dd>
      </div>
      <div class="case__fact">
        <dt>{{ t('work.year') }}</dt>
        <dd class="num">{{ project.date }}</dd>
      </div>
      <div v-if="project.metric" class="case__fact">
        <dt>{{ t('work.result') }}</dt>
        <dd><span class="num case__metric">{{ project.metric.value }}</span> {{ copy.metricLabel }}</dd>
      </div>
      <div v-if="links.length" class="case__fact">
        <dt>{{ t('work.links') }}</dt>
        <dd class="case__links">
          <a v-for="link in links" :key="link.href" :href="link.href" target="_blank" rel="noopener" class="prose-link">
            {{ link.label }}<UiIcon name="arrow-up-right" :size="13" />
          </a>
        </dd>
      </div>
    </dl>

    <div class="case__story">
      <p v-for="(paragraph, i) in paragraphs" :key="i">{{ paragraph }}</p>
    </div>

    <section class="case__section">
      <h2 class="section__title">{{ t('work.features') }}</h2>
      <ul class="case__features">
        <li v-for="feature in copy.features" :key="feature">{{ feature }}</li>
      </ul>
    </section>

    <section class="case__section">
      <h2 class="section__title">{{ t('work.stack') }}</h2>
      <ul class="case__stack">
        <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
      </ul>
    </section>

    <section v-if="images.length" class="case__gallery">
      <button
        v-for="(src, i) in images"
        :key="src"
        type="button"
        class="case__shot"
        :aria-label="`${copy.name} ${i + 1}`"
        @click="open(src, i)"
      >
        <img :src="src" :alt="`${copy.name} ${i + 1}`" loading="lazy" decoding="async" />
      </button>
    </section>

    <ImageViewer v-model="viewer.open" :src="viewer.src" :alt="viewer.alt" />
  </article>
</template>

<script setup lang="ts">
import { getProject } from '~/data/projects'

const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()

const project = getProject(String(route.params.slug))
if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))
const copy = computed(() => project.translations[lang.value])
const paragraphs = computed(() =>
  copy.value.longDescription
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean),
)

const links = computed(() =>
  [
    { href: project.links.live, label: t('work.live') },
    { href: project.links.repo, label: t('work.repo') },
    { href: project.links.dataset, label: t('work.dataset') },
  ].filter((l): l is { href: string; label: string } => !!l.href),
)

const images = computed(() => Object.values(project.images))
const viewer = reactive({ open: false, src: '', alt: '' })

const open = (src: string, i: number) => {
  viewer.src = src
  viewer.alt = `${copy.value.name} ${i + 1}`
  viewer.open = true
}

usePageSeo('work', {
  title: () => copy.value.name,
  description: () => copy.value.description,
})
</script>

<style scoped>
.case {
  padding-top: clamp(2rem, 5vw, 3rem);
}

.case__back {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.9375rem;
  color: var(--muted);
  transition: color var(--transition-fast);
}

.case__back:hover {
  color: var(--accent);
}

.case__head {
  margin-top: 2rem;
}

.case__title {
  font-size: clamp(2rem, 5vw, 2.75rem);
  letter-spacing: -0.03em;
}

.case__lead {
  margin-top: 0.75rem;
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--muted);
}

.case__facts {
  margin: 2rem 0 0;
  border-top: 1px solid var(--rule);
}

.case__fact {
  display: grid;
  grid-template-columns: 8rem minmax(0, 1fr);
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--rule);
  font-size: 0.9375rem;
}

.case__fact dt {
  color: var(--muted);
}

.case__fact dd {
  margin: 0;
}

.case__metric {
  font-weight: 500;
}

.case__links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.case__links a {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
}

.case__story {
  display: grid;
  gap: 1.1rem;
  margin-top: 2.5rem;
  font-size: 1.0625rem;
  line-height: 1.75;
}

.case__section {
  margin-top: 3rem;
}

.case__features {
  margin: 0;
  padding-left: 1.1rem;
  list-style: disc;
  display: grid;
  gap: 0.5rem;
  line-height: 1.6;
}

.case__features li::marker {
  color: var(--ink-35);
}

.case__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.case__stack li {
  font-size: 0.875rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: var(--ink-5);
}

.case__gallery {
  margin-top: 3rem;
  display: grid;
  gap: 1rem;
}

.case__shot {
  padding: 0;
  border: 1px solid var(--rule);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--ink-2);
  cursor: zoom-in;
}

.case__shot img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.case__shot:hover img {
  transform: scale(1.015);
}

@media (max-width: 560px) {
  .case__fact {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.2rem;
  }
}
</style>
