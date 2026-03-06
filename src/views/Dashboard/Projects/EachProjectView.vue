<script setup lang="ts">
import { projectsBreadcrumbOptions, projectsShowOptions } from '@/client/@tanstack/vue-query.gen'
import { useQuery } from '@tanstack/vue-query'
import { useRoute } from 'vue-router'
import { computed, inject, watchEffect, type Ref } from 'vue'
import { CalendarCheck, CalendarPlus, Folder, Layers, ListCheck } from 'lucide-vue-next'
import Button from '@/components/ui/button/Button.vue'
import AddTaskDialog from '@/components/projects/tasks/AddTaskDialog.vue'
import AddSubprojectDialog from '@/components/projects/sub/AddSubprojectDialog.vue'
import ProjectTask from '@/components/projects/tasks/ProjectTask.vue'
import SubprojectLi from '@/components/projects/sub/SubprojectLi.vue'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DateFormatter } from '@internationalized/date'
import EachProjectDropdown from '@/components/projects/each/EachProjectDropdown.vue'
import Progress from '@/components/ui/progress/Progress.vue'

const route = useRoute()
const projectId = computed(() => Number(route.params.id))

const projectBreadcrumbs = inject<Ref<Array<{ id: number; title: string }>>>('projectBreadcrumbs')

const {
  data: project,
  error,
  isLoading,
} = useQuery(
  computed(() => ({
    ...projectsShowOptions({ path: { project: projectId.value } }),
    retry: false,
  })),
)

const { data: bread } = useQuery(
  computed(() => ({
    ...projectsBreadcrumbOptions({ path: { project: projectId.value } }),
  })),
)

// Update breadcrumbs reactively using computed
if (projectBreadcrumbs) {
  watchEffect(() => {
    if (bread.value) {
      projectBreadcrumbs.value = bread.value as unknown as Array<{ id: number; title: string }>
    }
  })
}

const df = new DateFormatter('cs-CZ', {
  dateStyle: 'long',
})

const formatDate = (value: string | number | null | undefined) => {
  if (value === null || value === undefined) return ''

  const numericValue = typeof value === 'number' ? value : Number(value)
  const date = Number.isFinite(numericValue)
    ? new Date(numericValue < 1_000_000_000_000 ? numericValue * 1000 : numericValue)
    : new Date(value)

  return Number.isNaN(date.getTime()) ? '' : df.format(date)
}
</script>

<template>
  <div v-if="project" class="px-2 md:px-8 py-2">
    <div class="flex items-center px-2 md:px-0">
      <div class="flex-1">
        <div class="flex gap-2 md:gap-3 items-center">
          <Folder class="size-5.5 mb-0.5 md:size-6.5" />
          <h3 class="text-lg md:text-[26px] font-semibold">{{ project.data.title }}</h3>
          <div
            v-if="project.data.tag"
            class="rounded-full px-2.5 ml-2 py-1 text-xs md:text-[13px] font-medium border"
            :style="{
              borderColor: project.data.tag.color,
            }"
          >
            {{ project.data.tag.name }}
          </div>
        </div>
      </div>

      <div class="flex">
        <div class="hidden min-[1200px]:flex gap-3">
          <AddTaskDialog />
          <AddSubprojectDialog />
        </div>
        <div class="min-[1200px]:ml-3"><EachProjectDropdown :project="project.data" /></div>
      </div>
    </div>

    <Tabs v-if="!isLoading" default-value="all" class="w-full -mt-3 md:mt-0 pb-8">
      <TabsList
        class="max-md:w-full flex mt-8 h-auto bg-transparent p-0 pb-px border-b border-border rounded-none"
      >
        <TabsTrigger
          value="all"
          class="max-md:w-1/3 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-1 md:px-4"
        >
          <Folder class="size-4" />
          <span>Souhrn</span>
        </TabsTrigger>
        <TabsTrigger
          value="subprojects"
          class="max-md:w-1/3 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-1 md:px-4"
        >
          <Layers class="size-4" />
          <span>Podprojekty</span>
        </TabsTrigger>
        <TabsTrigger
          value="tasks"
          class="max-md:w-1/3 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-1 md:px-4"
        >
          <ListCheck class="size-4" />
          <span>Úkoly</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all" class="mt-1 md:mt-6">
        <div class="space-y-8 lg:space-y-10">
          <div v-if="error" class="space-y-4 items-center pt-4 flex flex-col">
            <p>Projekt s takovým id neexistuje</p>
            <Button class="inline" as-child>
              <RouterLink :to="{ name: 'projects' }">Zpět na projekty</RouterLink>
            </Button>
          </div>

          <div v-if="project && !isLoading" class="">
            <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              <div class="">
                <p class="text-muted-foreground">{{ project.data.description }}</p>
              </div>

              <div class="space-y-1">
                <div class="flex items-center">
                  <Progress :model-value="project.data.completion_percentage" />
                  <p class="text-sm text-muted-foreground ml-3">
                    {{ project.data.completion_percentage }}%
                  </p>
                </div>
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <CalendarPlus class="size-4 text-muted-foreground" />
                    <p>Vytvořeno: {{ formatDate(project.data.created_at) }}</p>
                  </div>

                  <div v-if="project.data.completed_at" class="flex items-center gap-2">
                    <CalendarCheck class="size-4 text-muted-foreground" />
                    <p>Splněno: {{ formatDate(project.data.completed_at) }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div
              v-if="project.data.tasks && project.data.tasks?.length > 0"
              class="my-8 md:my-6 space-y-3"
            >
              <div class="flex gap-2 items-center mb-4">
                <ListCheck class="size-5" />
                <h3 class="text-lg font-semibold">
                  Úkoly <span class="text-sm">({{ project.data.tasks.length }}x)</span>
                </h3>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
                <ProjectTask v-for="task in project.data.tasks" :key="task.id" :task="task" />
              </div>
            </div>

            <div
              v-if="project.data.subprojects && project.data.subprojects?.length > 0"
              class="my-8 md:my-6 space-y-3"
            >
              <div class="flex gap-2 items-center mb-4">
                <Layers class="size-5" />
                <h3 class="text-lg font-semibold">
                  Podprojekty <span class="text-sm">({{ project.data.subprojects.length }}x)</span>
                </h3>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
                <SubprojectLi
                  v-for="sub in project.data.subprojects"
                  :key="sub.id"
                  :project="sub"
                />
              </div>
            </div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="subprojects" class="mt-1 md:mt-6">
        <div class="space-y-8 lg:space-y-10">
          <div v-if="error" class="space-y-4 items-center pt-4 flex flex-col">
            <p>Projekt s takovým id neexistuje</p>
            <Button class="inline" as-child>
              <RouterLink :to="{ name: 'projects' }">Zpět na projekty</RouterLink>
            </Button>
          </div>

          <div v-if="project && !isLoading" class="">
            <div
              v-if="project.data.subprojects && project.data.subprojects?.length > 0"
              class="space-y-3"
            >
              <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
                <SubprojectLi
                  v-for="sub in project.data.subprojects"
                  :key="sub.id"
                  :project="sub"
                />
              </div>
            </div>
            <div v-else class="text-muted-foreground text-center py-8">Žádné podprojekty.</div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="tasks" class="mt-1 md:mt-6">
        <div class="space-y-8 lg:space-y-10">
          <div v-if="error" class="space-y-4 items-center pt-4 flex flex-col">
            <p>Projekt s takovým id neexistuje</p>
            <Button class="inline" as-child>
              <RouterLink :to="{ name: 'projects' }">Zpět na projekty</RouterLink>
            </Button>
          </div>

          <div v-if="project && !isLoading" class="">
            <div v-if="project.data.tasks && project.data.tasks?.length > 0" class="space-y-3">
              <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
                <ProjectTask v-for="task in project.data.tasks" :key="task.id" :task="task" />
              </div>
            </div>
            <div v-else class="text-muted-foreground text-center py-8">Žádné úkoly.</div>
          </div>
        </div>
      </TabsContent>
    </Tabs>

    <div v-if="isLoading" class="space-y-8 lg:space-y-10">
      <div class="space-y-4 items-center pt-4 flex flex-col">
        <p>Načítání...</p>
      </div>
    </div>
  </div>
</template>
