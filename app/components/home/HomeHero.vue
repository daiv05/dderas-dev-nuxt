<template>
  <section class="intro column">
    <h1 class="intro__name">David Deras</h1>
    <p class="intro__role">{{ t('home.intro.role') }}</p>
    <p class="intro__bio">{{ t('home.intro.bio') }}</p>
    <i18n-t keypath="home.intro.bio2" tag="p" class="intro__bio" scope="global">
      <template #doctorMaiz>
        <NuxtLink :to="localePath('/work/doctormaiz')" class="prose-link">DoctorMaiz</NuxtLink>
      </template>
    </i18n-t>
    <div class="intro__actions">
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
const localePath = useLocalePath()
</script>

<style scoped>
.intro__name {
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.intro__role {
  margin-top: 0.4rem;
  color: var(--muted);
  font-size: 1.0625rem;
}

.intro__bio {
  margin-top: 1.5rem;
  font-size: 1.0625rem;
  line-height: 1.7;
  max-width: var(--reading-width);
}

.intro__bio + .intro__bio {
  margin-top: 1rem;
}

.intro__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.5rem;
  margin-top: 2rem;
}
</style>
