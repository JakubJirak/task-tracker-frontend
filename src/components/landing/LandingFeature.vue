<script setup lang="ts">
defineProps<{
  title: string
  text: string
  image: string
  alt: string
  reverse?: boolean
}>()
</script>

<template>
  <article class="grid items-center gap-6 md:grid-cols-5 md:gap-12">
    <div class="md:col-span-2" :class="{ 'md:order-last': reverse }">
      <h3 class="text-2xl font-semibold text-balance">{{ title }}</h3>
      <p class="mt-3 leading-relaxed text-muted-foreground">{{ text }}</p>
    </div>
    <img
      :src="image"
      :alt="alt"
      width="1536"
      height="1080"
      loading="lazy"
      class="h-auto w-full rounded-xl border md:col-span-3"
    />
  </article>
</template>
