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
definePageMeta({ layout: 'default' })

usePageSeo('home')
</script>

<style scoped>
.home {
  padding-top: clamp(2.5rem, 7vw, 4.5rem);
}
</style>
