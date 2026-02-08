<script setup lang="ts">
import type { ProjectResource } from '@/client'
import Card from '../ui/card/Card.vue'
import CardContent from '../ui/card/CardContent.vue'
import CardTitle from '../ui/card/CardTitle.vue'
import ProjectLiDropdown from './ProjectLiDropdown.vue'
import Progress from '../ui/progress/Progress.vue'

const { project } = defineProps<{
  project: ProjectResource
}>()
</script>

<template>
  <RouterLink :to="{ name: 'each-project', params: { id: project.id } }">
    <Card
      class="mb-0 transition-all duration-300 pt-4 pb-5"
      :class="{
        'opacity-60': project.is_completed,
      }"
    >
      <CardContent class="flex flex-col gap-3 px-5">
        <div class="flex gap-3 items-center flex-wrap">
          <CardTitle
            class="flex-1 min-w-0 transition-all duration-300"
            :class="{
              'text-muted-foreground line-through': project.is_completed,
            }"
          >
            {{ project.title }}
          </CardTitle>
          <div
            v-if="project.tag"
            class="rounded-full px-2.5 py-1 text-[13px] font-medium border"
            :style="{
              borderColor: project.tag.color,
            }"
          >
            {{ project.tag.name }}
          </div>
        </div>
        <div
          v-if="project.completion_percentage !== undefined"
          class="flex items-center gap-4 mt-1"
        >
          <Progress :model-value="project.completion_percentage" />
          <p class="text-muted-foreground text-sm">{{ project.completion_percentage }}%</p>
        </div>

        <div class="flex items-end gap-2 mt-1">
          <p
            class="flex-1 transition-all duration-300 text-muted-foreground"
            :class="{
              'text-gray-600': project.is_completed,
            }"
          >
            {{ project.description }}
          </p>

          <ProjectLiDropdown :project />
        </div>
      </CardContent>
    </Card>
  </RouterLink>
</template>
