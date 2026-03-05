<script setup lang="ts">
import type { TagResource } from '@/client'
import TagLi from './TagLi.vue'
import type { FunctionalComponent } from 'vue'

const { title, tags } = defineProps<{
  title: string
  icon: FunctionalComponent
  tags: TagResource[]
}>()
</script>

<template>
  <div>
    <div class="flex gap-2 items-center mb-3">
      <component :is="icon" class="size-4.5 md:size-5" />
      <h2 class="text-base md:text-lg font-medium">{{ title }}</h2>
    </div>

    <div class="flex gap-2 md:gap-4 flex-wrap">
      <TagLi v-for="tag in tags" :key="tag.id" :tag="tag" />
    </div>
  </div>
</template>
