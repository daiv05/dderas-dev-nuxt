<template>
  <div class="home">
    <HomeHero />
    <HomeSpace />
    <div class="column">
      <HomeWork />
      <HomeExperience />
      <HomeWriting />
      <HomeContact />
    </div>
  </div>
</template>

<script setup lang="ts">
import { contactInfo } from '~/data/contact'

definePageMeta({ layout: 'default' })

usePageSeo('home')

const { t, locale } = useI18n()
const { url: siteUrl } = useSiteConfig()

const profileJsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  inLanguage: locale.value,
  mainEntity: {
    '@type': 'Person',
    name: contactInfo.name,
    alternateName: 'David Alejandro Deras Cerros',
    jobTitle: contactInfo.title,
    description: t('home.intro.bio'),
    image: new URL('/img/me/david-deras.webp', siteUrl).toString(),
    url: siteUrl,
    email: `mailto:${contactInfo.email}`,
    sameAs: Object.values(contactInfo.socials),
    worksFor: { '@type': 'GovernmentOrganization', name: 'Secretaría de Innovación de la Presidencia' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de El Salvador' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: contactInfo.city,
      addressCountry: contactInfo.countryCode,
    },
    knowsLanguage: ['es', 'en'],
    knowsAbout: [
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'AI Agents',
      'Model Context Protocol',
      'Machine Learning',
      'Laravel',
      'Vue.js',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'pgvector',
      'Google Cloud',
    ],
  },
}))

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () => JSON.stringify(profileJsonLd.value),
    },
  ],
})
</script>

<style scoped>
.home {
  padding-top: clamp(2.5rem, 7vw, 4.5rem);
}
</style>
