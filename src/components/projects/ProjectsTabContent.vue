<script setup lang="ts">
import type { ProjectResource } from '@/client'
import ProjectLi from '@/components/projects/ProjectLi.vue'

interface Props {
  projects: Array<ProjectResource>
  emptyMessage?: string
}

withDefaults(defineProps<Props>(), {
  emptyMessage: 'Žádné projekty.',
})
</script>

<template>
  <div v-if="!projects || projects.length === 0" class="py-8 text-center text-muted-foreground">
    {{ emptyMessage }}
  </div>
  <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
    <ProjectLi v-for="project in projects" :key="project.id" :project />
  </div>
</template>
