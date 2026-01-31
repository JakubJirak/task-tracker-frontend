<script setup lang="ts">
import type { ProjectTaskResource } from '@/client'
import Card from '../../ui/card/Card.vue'
import CardContent from '../../ui/card/CardContent.vue'
import CardTitle from '../../ui/card/CardTitle.vue'
import { Checkbox } from '../../ui/checkbox'

import { useMutation, useQueryClient } from '@tanstack/vue-query'
import {
  projectsShowQueryKey,
  projectsTasksCompleteMutation,
  projectsTasksReopenMutation,
} from '@/client/@tanstack/vue-query.gen'
import { useRoute } from 'vue-router'
import TaskLiDropdown from './TaskLiDropdown.vue'

const queryClient = useQueryClient()
const route = useRoute()
const projectId = Number(route.params.id)

const { task } = defineProps<{
  task: ProjectTaskResource
}>()

const completeMut = useMutation({
  ...projectsTasksCompleteMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: projectId } }),
    })
  },
})

const reopenMut = useMutation({
  ...projectsTasksReopenMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: projectId } }),
    })
  },
})

const handleCheckboxChange = (value: boolean) => {
  if (value) {
    completeMut.mutate({
      path: { project: projectId, task: task.id as unknown as string }, // TODO: fix project id
    })
    console.log(projectId)
    console.log(task.project_id)
  } else {
    reopenMut.mutate({
      path: { project: projectId, task: task.id as unknown as string },
    })
  }
}
</script>

<template>
  <Card
    class="mb-0 transition-all duration-300 pt-4 pb-5"
    :class="{
      'opacity-60': task.is_completed,
    }"
  >
    <CardContent class="flex flex-col gap-3 px-5">
      <div class="flex gap-3 items-center flex-wrap">
        <Checkbox :checked="task.is_completed" @update:checked="handleCheckboxChange" />
        <CardTitle
          class="flex-1 min-w-0 transition-all duration-300"
          :class="{
            'text-muted-foreground line-through': task.is_completed,
          }"
        >
          {{ task.title }}
        </CardTitle>
      </div>
      <div class="flex items-end gap-2 mt-1">
        <p
          class="flex-1 transition-all duration-300"
          :class="{
            'text-muted-foreground/70': task.is_completed,
          }"
        >
          {{ task.description }}
        </p>
        <TaskLiDropdown :task />
      </div>
    </CardContent>
  </Card>
</template>
