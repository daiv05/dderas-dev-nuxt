<template>
  <section id="contact" class="section contact">
    <h2 class="section__title">{{ t('home.contact.title') }}</h2>
    <p class="contact__lead">{{ t('home.contact.lead') }}</p>
    <div class="contact__actions">
      <UiButton variant="solid" :href="`mailto:${contactInfo.email}`">
        <UiIcon name="mail" :size="16" />
        {{ t('home.intro.cta') }}
      </UiButton>
      <UiButton variant="ghost" :href="contactInfo.socials.linkedin">
        <UiIcon name="linkedin" :size="16" />
        LinkedIn
      </UiButton>
      <UiButton variant="ghost" :href="contactInfo.socials.github">
        <UiIcon name="github" :size="16" />
        GitHub
      </UiButton>
    </div>
  </section>
</template>

<script setup lang="ts">
import { contactInfo } from '~/data/contact'

const { t } = useI18n()
</script>

<style scoped>
.contact__lead {
  max-width: var(--reading-width);
  line-height: 1.7;
}

.contact__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.5rem;
  margin-top: 1.5rem;
}
</style>
