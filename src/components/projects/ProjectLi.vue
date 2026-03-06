<script setup lang="ts">
import type { ProjectResource } from '@/client'
import Card from '../ui/card/Card.vue'
import CardContent from '../ui/card/CardContent.vue'
import CardTitle from '../ui/card/CardTitle.vue'
import ProjectLiDropdown from './ProjectLiDropdown.vue'
import Progress from '../ui/progress/Progress.vue'
import { DateFormatter } from '@internationalized/date'
import { CalendarPlus } from 'lucide-vue-next'

const { project } = defineProps<{
  project: ProjectResource
}>()

const df = new DateFormatter('cs-CZ', {
  dateStyle: 'long',
})
</script>

<template>
  <RouterLink :to="{ name: 'each-project', params: { id: project.id } }">
    <Card
      class="mb-0 transition-all duration-300 pt-3 md:pt-4 pb-3 md:pb-5"
      :class="{
        'opacity-60': project.is_completed,
      }"
    >
      <CardContent class="flex flex-col gap-3 px-4 md:px-5">
        <div class="flex gap-3 items-center flex-wrap">
          <CardTitle
            class="flex-1 min-w-0 transition-all duration-300"
            :class="{
              'text-muted-foreground': project.is_completed,
            }"
          >
            {{ project.title }}
          </CardTitle>
          <div
            v-if="project.tag"
            class="rounded-full px-2.5 py-1 text-[11px] md:text-[13px] font-medium border"
            :style="{
              borderColor: project.tag.color,
            }"
          >
            {{ project.tag.name }}
          </div>
        </div>
        <div class="flex items-center gap-2">
          <CalendarPlus class="size-4 md:size-4.5 mb-0.5 md:mb-0 text-muted-foreground" />
          <p
            class="text-[14px] md:text-[15px] text-muted-foreground transition-all duration-300"
            :class="{
              'text-gray-600': project.is_completed,
            }"
          >
            {{ df.format(new Date(project.created_at as string)) }}
          </p>
        </div>
        <div v-if="project.completion_percentage !== undefined" class="flex items-center mt-1">
          <Progress :model-value="project.completion_percentage" />
          <p class="text-muted-foreground text-[14px] md:text-[15px] ml-3 mr-4">
            {{ project.completion_percentage }}%
          </p>
          <ProjectLiDropdown :project />
        </div>
      </CardContent>
    </Card>
  </RouterLink>
</template>
