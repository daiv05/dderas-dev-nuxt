<template>
  <div class="work-index column">
    <header>
      <h1 class="work-index__title">{{ t('work.title') }}</h1>
      <p class="work-index__lead">{{ t('work.lead') }}</p>
    </header>
    <ul class="row-list work-index__list">
      <li v-for="project in projectList" :key="project.id">
        <NuxtLink :to="localePath(`/work/${project.id}`)" class="work-row">
          <span class="work-row__main">
            <span class="work-row__name">{{ project.translations[lang].name }}</span>
            <span class="work-row__desc">{{ project.translations[lang].description }}</span>
          </span>
          <span class="work-row__year num">{{ project.date }}</span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { projectList } from '~/data/projects'

const { t, locale } = useI18n()
const localePath = useLocalePath()

const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))

usePageSeo('work')
</script>

<style scoped>
.work-index {
  padding-top: clamp(2.5rem, 7vw, 4.5rem);
}

.work-index__title {
  font-size: clamp(2rem, 5vw, 2.75rem);
  letter-spacing: -0.03em;
}

.work-index__lead {
  margin-top: 0.75rem;
  color: var(--muted);
  font-size: 1.0625rem;
  max-width: var(--reading-width);
}

.work-index__list {
  margin-top: 2.5rem;
}

.work-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1.5rem;
  align-items: baseline;
  padding: 1.1rem 0;
}

.work-row__main {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.work-row__name {
  font-weight: 500;
  transition: color var(--transition-fast);
}

.work-row:hover .work-row__name {
  color: var(--accent);
}

.work-row__desc {
  color: var(--muted);
  font-size: 0.9375rem;
  line-height: 1.6;
}

.work-row__year {
  color: var(--muted);
}
</style>
