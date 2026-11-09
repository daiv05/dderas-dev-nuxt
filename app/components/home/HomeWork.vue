<template>
  <section id="work" class="section">
    <h2 class="section__title">{{ t('home.work.title') }}</h2>
    <ul class="row-list" @mouseleave="focus(null)">
      <li v-for="project in featured" :key="project.id">
        <NuxtLink
          :to="localePath(`/work/${project.id}`)"
          class="project"
          @mouseenter="focus(project.cluster)"
          @focus="focus(project.cluster)"
          @blur="focus(null)"
        >
          <span class="project__main">
            <span class="project__name">{{ project.translations[lang].name }}</span>
            <span class="project__desc">{{ summary(project) }}</span>
          </span>
          <span v-if="project.metric" class="project__metric">
            <span class="project__metric-value" :class="{ num: /\d/.test(project.metric.value) }">{{ project.metric.value }}</span>
            <span class="project__metric-label">{{ shortLabel(project) }}</span>
            <span v-if="project.translations[lang].metricNote" class="project__metric-label">{{ project.translations[lang].metricNote }}</span>
          </span>
          <UiIcon name="arrow-right" :size="16" class="project__arrow" />
        </NuxtLink>
      </li>
    </ul>
    <NuxtLink :to="localePath('/work')" class="section-more">
      {{ t('home.work.all') }}
      <UiIcon name="arrow-right" :size="14" />
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
import type { Project, ProjectCluster } from '~/data/projects'
import { projectList } from '~/data/projects'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { activeCluster } = useEmbeddingSpace()

const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))
const featured = projectList.filter((p) => p.featured)

const summary = (project: Project) => project.translations[lang.value].category
const shortLabel = (project: Project) => project.translations[lang.value].metricLabel?.split('·')[0]?.trim() ?? ''

const focus = (cluster: ProjectCluster | null) => {
  activeCluster.value = cluster
}
</script>

<style scoped>
.project {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 1rem;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
}

.project__main {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

.project__name {
  font-weight: 500;
  transition: color var(--transition-fast);
}

.project__desc {
  color: var(--muted);
  font-size: 0.9375rem;
}

.project__metric {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
}

.project__metric-value {
  font-weight: 500;
}

.project__metric-label {
  font-size: 0.8125rem;
  color: var(--muted);
}

.project__arrow {
  color: var(--muted);
  opacity: 0;
  transform: translateX(-4px);
  transition: opacity var(--transition-fast), transform var(--transition-fast), color var(--transition-fast);
}

.project:hover .project__name,
.project:focus-visible .project__name {
  color: var(--accent);
}

.project:hover .project__arrow,
.project:focus-visible .project__arrow {
  opacity: 1;
  transform: none;
  color: var(--accent);
}

@media (max-width: 560px) {
  .project {
    grid-template-columns: minmax(0, 1fr);
  }

  .project__metric {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 0.5rem;
    text-align: left;
  }

  .project__arrow {
    display: none;
  }
}
</style>
