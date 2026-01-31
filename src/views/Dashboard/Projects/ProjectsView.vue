<script setup lang="ts">
import { Folder } from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
import AddProjectDialog from '@/components/projects/AddProjectDialog.vue'
import { useQuery } from '@tanstack/vue-query'
import { projectsIndexOptions } from '@/client/@tanstack/vue-query.gen'
import ProjectLi from '@/components/projects/ProjectLi.vue'

const { data: projects, isLoading } = useQuery({
  ...projectsIndexOptions(),
})
</script>

<template>
  <div class="px-8 py-2">
    <div class="flex">
      <div class="flex-1">
        <div class="flex gap-3 items-center mb-2">
          <Folder class="size-6.5" />
          <h3 class="text-[26px] font-semibold">Projekty</h3>
        </div>
        <p class="text-muted-foreground text-[15px]">
          Klikněte na tag pro možnosti úpravy nebo smazání.
        </p>
      </div>

      <AddProjectDialog />
    </div>

    <Separator class="my-6" />

    <div v-if="projects && !isLoading" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      <ProjectLi v-for="project in projects.data" :key="project.id" :project />
    </div>
  </div>
</template>
