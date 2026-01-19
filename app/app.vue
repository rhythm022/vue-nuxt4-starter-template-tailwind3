<script setup lang="ts">
// Clean app entry point for company website
import { Toaster } from '@/components/ui/sonner'
import 'vue-sonner/style.css'

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
  ],
  htmlAttrs: {
    lang: 'en',
  },
})

const title = 'Company Website'
const description = 'Official website for our company'

useSeoMeta({
  title,
  description,
})
</script>

<template>
  <Body class="antialiased bg-background text-foreground">
    <div id="app">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
      <Toaster />
    </div>
  </Body>
</template>
