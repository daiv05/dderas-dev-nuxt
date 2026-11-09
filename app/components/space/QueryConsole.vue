<template>
  <div class="query">
    <form class="query__bar" role="search" @submit.prevent="submit">
      <label :for="inputId" class="query__prompt"><UiIcon name="search" :size="16" /></label>
      <input
        :id="inputId"
        v-model="text"
        class="query__input"
        type="search"
        autocomplete="off"
        spellcheck="false"
        :placeholder="t('home.query.placeholder')"
        :aria-label="t('home.query.label')"
      />
      <span v-if="results.length" class="query__meta num" aria-hidden="true">{{ t('home.query.count', { n: results.length }) }}</span>
    </form>

    <div class="query__chips" :aria-label="t('home.query.suggested')">
      <button
        v-for="q in space.queries"
        :key="q.text"
        type="button"
        class="query__chip"
        :class="{ 'is-active': activeQuery?.text === q.text }"
        @click="pick(q.text)"
      >
        {{ q.text }}
      </button>
    </div>

    <ol v-if="results.length" class="query__results" :aria-label="t('home.query.results')" aria-live="polite">
      <li v-for="r in results" :key="r.id" class="query__result">
        <span :class="['query__dot', `is-${r.cluster}`]" aria-hidden="true"></span>
        <NuxtLink v-if="r.href" :to="localeHref(r.href)" :prefetch="false" class="query__label">{{ r.label }}</NuxtLink>
        <span v-else class="query__label">{{ r.label }}</span>
        <span v-if="r.score !== null" class="query__score num" :title="t('home.query.score')">{{ r.score.toFixed(2) }}</span>
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ autoplay?: boolean }>(), { autoplay: false })

const { t } = useI18n()
const localePath = useLocalePath()
const { space, activeQuery, runQuery } = useEmbeddingSpace()
const { ready } = useMotionPreference()

const inputId = useId()
const text = ref('')

const results = computed(() => {
  const q = activeQuery.value
  if (!q) return []
  const seen = new Set<string>()
  return q.neighbors
    .map((i, rank) => {
      const point = space.value.points[i]
      return point ? { ...point, score: q.scores?.[rank] ?? null } : null
    })
    .filter((p): p is NonNullable<typeof p> => !!p)
    .filter((p) => {
      const key = `${p.label}|${p.href}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
})

const localeHref = (href: string) => {
  const [path, hash] = href.split('#')
  const base = localePath(path || '/')
  return hash ? `${base}#${hash}` : base
}

const pick = (value: string) => {
  text.value = value
  runQuery(value)
}

const submit = () => {
  const resolved = runQuery(text.value)
  if (resolved && !text.value.trim()) text.value = resolved.text
}

const autoplayFirst = () => {
  const first = space.value.queries[0]?.text
  if (!first || activeQuery.value) return
  pick(first)
}

onMounted(() => {
  if (!props.autoplay) return
  if (ready.value) autoplayFirst()
  else {
    const stop = watch(ready, (r) => {
      if (!r) return
      stop()
      autoplayFirst()
    })
  }
})
</script>

<style scoped>
.query {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.75rem;
  min-width: 0;
}

.query__bar {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: var(--paper);
  border: 1px solid var(--rule);
  border-radius: 8px;
  padding: 0.6rem 0.8rem;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.query__bar:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 18%, transparent);
}

.query__prompt {
  display: inline-flex;
  color: var(--muted);
}

.query__input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: 0;
  outline: none;
  color: var(--ink);
  font: inherit;
  font-size: 0.9375rem;
}

.query__input:focus-visible {
  outline: none;
}

.query__input::placeholder {
  color: var(--muted);
}

.query__input::-webkit-search-cancel-button {
  display: none;
}

.query__meta {
  color: var(--muted);
  font-size: 0.75rem;
}

.query__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.query__chip {
  font: inherit;
  font-size: 0.8125rem;
  color: var(--muted);
  background: var(--ink-5);
  border: 0;
  border-radius: 999px;
  padding: 0.3rem 0.7rem;
  max-width: 100%;
  text-align: left;
  cursor: pointer;
  transition: color var(--transition-fast), background-color var(--transition-fast);
}

.query__chip:hover,
.query__chip.is-active {
  color: var(--ink);
  background: var(--ink-10);
}

.query__results {
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 0;
  border-top: 1px solid var(--rule);
}

.query__result {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--rule);
  font-size: 0.9375rem;
}

.query__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.query__dot.is-agents {
  background: var(--accent);
}

.query__dot.is-rag {
  background: var(--ink);
}

.query__dot.is-ml {
  background: var(--signal);
}

.query__dot.is-fullstack {
  background: var(--leaf);
}

.query__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.query__score {
  color: var(--muted);
  font-size: 0.8125rem;
}

a.query__label:hover {
  color: var(--accent);
}
</style>
