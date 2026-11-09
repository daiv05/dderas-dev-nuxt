<template>
  <section class="space-block column-wide" :aria-labelledby="headingId">
    <div class="space-block__frame">
      <EmbeddingSpace />
    </div>
    <div class="space-block__below">
      <div class="space-block__text">
        <h2 :id="headingId" class="space-block__title">{{ t('home.space.title') }}</h2>
        <p class="space-block__caption">{{ t('home.space.caption') }}</p>
      </div>
      <QueryConsole autoplay class="space-block__query" />
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const headingId = useId()
</script>

<style scoped>
.space-block {
  margin-top: var(--section-gap);
}

.space-block__frame {
  position: relative;
  height: clamp(20rem, 50vw, 34rem);
  border-radius: var(--radius-md);
  background: var(--canvas);
  border: 1px solid var(--rule);
  overflow: hidden;
}

.space-block__below {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  gap: 1.5rem 2.5rem;
  margin-top: 1.25rem;
  align-items: start;
}

.space-block__title {
  font-size: 1.25rem;
  font-weight: 600;
}

.space-block__caption {
  margin-top: 0.4rem;
  color: var(--muted);
  font-size: 0.9375rem;
  line-height: 1.6;
}

@media (max-width: 760px) {
  .space-block__below {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
