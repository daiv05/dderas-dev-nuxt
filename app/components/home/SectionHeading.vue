<template>
  <div class="section-heading">
    <h2 class="section-heading__title">{{ title }}</h2>
    <p v-if="note" class="section-heading__note">{{ note }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ index?: string; title: string; note?: string }>()
</script>

<style scoped>
.section-heading {
  margin-bottom: 1.25rem;
}

.section-heading__title {
  font-size: 1.25rem;
  font-weight: 600;
}

.section-heading__note {
  margin-top: 0.3rem;
  font-size: 0.9375rem;
  color: var(--muted);
}
</style>
