<script setup lang="ts">
import { projectsShowOptions } from '@/client/@tanstack/vue-query.gen'
import { useQuery } from '@tanstack/vue-query'
import { useRoute } from 'vue-router'
import { Folder } from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
import Button from '@/components/ui/button/Button.vue'
import AddTaskDialog from '@/components/projects/tasks/AddTaskDialog.vue'
import AddSubprojectDialog from '@/components/projects/AddSubprojectDialog.vue'
import ProjectTask from '@/components/projects/tasks/ProjectTask.vue'

const route = useRoute()
const projectId = route.params.id

const { data: project, error } = useQuery({
  ...projectsShowOptions({ path: { project: Number(projectId) } }),
  retry: false,
})
</script>

<template>
  <div v-if="project" class="px-8 py-2">
    <div class="flex">
      <div class="flex-1">
        <div class="flex gap-3 items-center">
          <Folder class="size-6.5" />
          <h3 class="text-[26px] font-semibold">{{ project.data.title }}</h3>
        </div>
      </div>

      <div class="flex gap-3">
        <AddTaskDialog />
        <AddSubprojectDialog />
      </div>
    </div>

    <Separator class="my-6" />

    <div class="space-y-8 lg:space-y-10">
      <div v-if="error" class="space-y-4 items-center pt-4 flex flex-col">
        <p>Projekt s takovým id neexistuje</p>
        <Button class="inline" as-child>
          <RouterLink :to="{ name: 'projects' }">Zpět na projekty</RouterLink>
        </Button>
      </div>

      <div v-if="project" class="">
        <p>{{ project.data.description }}</p>
        <p>Splneno: {{ project.data.completion_percentage }}%</p>
        <p>{{ project.data.is_completed ? 'Splnen' : 'Nesplnen' }}</p>
        <div v-if="project.data.tasks" class="my-4 space-y-3">
          <p>Ukoly:</p>
          <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <ProjectTask v-for="task in project.data.tasks" :key="task.id" :task="task" />
          </div>
        </div>

        <div v-if="project.data.tasks" class="my-4">
          <p>Podprojekty:</p>
          <div v-for="subproject in project.data.subprojects" :key="subproject.id" class="">
            {{ subproject.title }} - {{ subproject.is_completed ? 'Splnen' : 'Nesplnen' }}
          </div>
        </div>
      </div>
      <pre v-if="project">{{ project }}</pre>
    </div>
  </div>
</template>
