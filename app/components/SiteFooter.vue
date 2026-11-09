<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <p class="site-footer__meta">© {{ year }} David Deras · San Salvador, El Salvador</p>
      <nav class="site-footer__links" :aria-label="t('footer.label')">
        <a :href="`mailto:${contactInfo.email}`">{{ t('footer.email') }}</a>
        <a :href="contactInfo.socials.linkedin" target="_blank" rel="noopener">LinkedIn</a>
        <a :href="contactInfo.socials.github" target="_blank" rel="noopener">GitHub</a>
        <NuxtLink :to="localePath('/resources')">{{ t('navigation.items.resources') }}</NuxtLink>
      </nav>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { contactInfo } from '~/data/contact'

const { t } = useI18n()
const localePath = useLocalePath()

const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  margin-top: var(--section-gap);
}

.site-footer__inner {
  max-width: calc(var(--column) + var(--gutter) * 2);
  margin: 0 auto;
  padding: 1.75rem var(--gutter) 2.5rem;
  border-top: 1px solid var(--rule);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.site-footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.site-footer__links a {
  transition: color var(--transition-fast);
}

.site-footer__links a:hover {
  color: var(--accent);
}
</style>
