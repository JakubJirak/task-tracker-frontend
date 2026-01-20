<script setup lang="ts">
import type { TagResource } from '@/client'

const { title, tags } = defineProps<{
  title: string
  tags: TagResource[]
}>()
</script>

<template>
  <div>
    <h2 class="text-lg font-medium mb-2">{{ title }}</h2>
    <ul>
      <li
        v-for="tag in tags"
        :key="tag.id"
        class="inline-flex items-center gap-2 bg-secondary rounded-lg pl-2 pr-3 py-1 text-sm font-semibold mr-2 mb-2"
      >
        <div class="size-3 rounded-full" :style="{ backgroundColor: tag.color }" />
        <p>{{ tag.name }}</p>
      </li>
    </ul>
  </div>
</template>
