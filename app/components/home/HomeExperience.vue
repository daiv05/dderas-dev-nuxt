<template>
  <section id="experience" class="section">
    <h2 class="section__title">{{ t('home.experience.title') }}</h2>
    <ul class="row-list">
      <li v-for="entry in experienceList" :key="entry.id" class="job">
        <div class="job__head">
          <span class="job__role">{{ entry.translations[lang].role }}</span>
          <span class="job__dates num">{{ range(entry.start, entry.end) }}</span>
        </div>
        <p class="job__org">{{ entry.translations[lang].org }}</p>
        <ul v-if="entry.translations[lang].bullets.length > 1" class="job__bullets">
          <li v-for="bullet in entry.translations[lang].bullets" :key="bullet">{{ bullet }}</li>
        </ul>
        <p v-else class="job__summary">{{ entry.translations[lang].bullets[0] }}</p>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { experienceList } from '~/data/experience'

const { t, locale } = useI18n()

const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))

const range = (start: string, end: string | null) => {
  const from = start.slice(0, 4)
  const to = end ? end.slice(0, 4) : t('home.experience.present')
  return from === to ? from : `${from} – ${to}`
}
</script>

<style scoped>
.job {
  padding: 1.1rem 0;
}

.job__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
}

.job__role {
  font-weight: 500;
}

.job__dates {
  color: var(--muted);
  white-space: nowrap;
}

.job__org {
  color: var(--muted);
  font-size: 0.9375rem;
}

.job__bullets {
  margin: 0.75rem 0 0;
  padding-left: 1.1rem;
  list-style: disc;
  display: grid;
  gap: 0.4rem;
  font-size: 0.9375rem;
  line-height: 1.6;
}

.job__bullets li::marker {
  color: var(--ink-35);
}

.job__summary {
  margin-top: 0.5rem;
  font-size: 0.9375rem;
  line-height: 1.6;
}
</style>
