<template>
  <section id="writing" class="section">
    <h2 class="section__title">{{ t('home.writing.title') }}</h2>
    <ul class="row-list">
      <li v-for="post in latest" :key="post.slug">
        <NuxtLink :to="localePath(`/blog/${post.slug}`)" :prefetch="false" class="post">
          <span class="post__title">{{ post.title }}</span>
          <time class="post__date num" :datetime="post.date">{{ formatDate(post.date) }}</time>
        </NuxtLink>
      </li>
    </ul>
    <NuxtLink :to="localePath('/blog')" class="section-more">
      {{ t('home.writing.all') }}
      <UiIcon name="arrow-right" :size="14" />
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { getPosts } = useBlog()

const { data: latest } = await useAsyncData(() => `home-writing-${locale.value}`, () => getPosts(), {
  watch: [locale],
  transform: (posts) =>
    posts
      .filter((p) => p.slug)
      .slice(0, 5)
      .map((p) => ({ slug: p.slug, title: p.title, date: p.date })),
})

const formatDate = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(locale.value === 'es' ? 'es-SV' : 'en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
}
</script>

<style scoped>
.post {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1.5rem;
  padding: 0.85rem 0;
}

.post__title {
  transition: color var(--transition-fast);
}

.post:hover .post__title {
  color: var(--accent);
}

.post__date {
  color: var(--muted);
  white-space: nowrap;
}
</style>
