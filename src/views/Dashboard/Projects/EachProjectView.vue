<script setup lang="ts">
import { projectsShowOptions } from '@/client/@tanstack/vue-query.gen'
import { useQuery } from '@tanstack/vue-query'
import { useRoute } from 'vue-router'
import { Folder } from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
import Button from '@/components/ui/button/Button.vue'

const route = useRoute()
const projectId = route.params.id

const { data: project, error } = useQuery({
  ...projectsShowOptions({ path: { project: Number(projectId) } }),
  retry: false,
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

      <p>dialog</p>
    </div>

    <Separator class="my-6" />

    <div class="space-y-8 lg:space-y-10">
      <div v-if="error" class="space-y-4 items-center pt-4 flex flex-col">
        <p>Projekt s takovým id neexistuje</p>
        <Button class="inline" as-child>
          <RouterLink :to="{ name: 'projects' }">Zpět na projekty</RouterLink>
        </Button>
      </div>
      <pre v-if="project">{{ project }}</pre>
    </div>
  </div>
</template>
