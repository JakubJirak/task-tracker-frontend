<script setup lang="ts">
import type { TagResource } from '@/client'
import TagLi from './TagLi.vue'

const { title, tags } = defineProps<{
  title: string
  tags: TagResource[]
}>()
</script>

<template>
  <div>
    <h2 class="text-lg font-medium mb-3">{{ title }}</h2>
    <div class="flex gap-4 flex-wrap">
      <TagLi v-for="tag in tags" :key="tag.id" :tag="tag" />
    </div>
  </div>
</template>
