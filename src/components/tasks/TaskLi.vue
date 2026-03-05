<script setup lang="ts">
import type { TaskResource } from '@/client'
import { DateFormatter } from '@internationalized/date'
import Card from '../ui/card/Card.vue'
import CardContent from '../ui/card/CardContent.vue'
import CardTitle from '../ui/card/CardTitle.vue'
import { Checkbox } from '../ui/checkbox'
import { Calendar } from 'lucide-vue-next'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import {
  tasksCompleteMutation,
  tasksIndexQueryKey,
  tasksReopenMutation,
} from '@/client/@tanstack/vue-query.gen'
import TaskLiDropdown from './TaskLiDropdown.vue'

const queryClient = useQueryClient()

const { task } = defineProps<{
  task: TaskResource
}>()

const completeMut = useMutation({
  ...tasksCompleteMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: tasksIndexQueryKey() })
  },
})

const reopenMut = useMutation({
  ...tasksReopenMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: tasksIndexQueryKey() })
  },
})

const df = new DateFormatter('cs-CZ', {
  dateStyle: 'long',
})

const handleCheckboxChange = (value: boolean) => {
  if (value) {
    completeMut.mutate({
      path: { task: task.id },
    })
  } else {
    reopenMut.mutate({
      path: { task: task.id },
    })
  }
}
</script>

<template>
  <Card
    class="mb-0 transition-all duration-300 pt-3 md:pt-4 pb-4 md:pb-5"
    :class="{
      'opacity-60': task.is_completed,
    }"
  >
    <CardContent class="flex flex-col gap-3 px-4 md:px-5">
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
        <div
          v-if="task.tag"
          class="rounded-full px-2.5 py-1 text-[11px] md:text-[13px] font-medium border"
          :style="{
            borderColor: task.tag.color,
          }"
        >
          {{ task.tag.name }}
        </div>
      </div>
      <div v-if="task.due_date" class="flex items-center gap-1.5 md:gap-2 -mt-1 mb-1">
        <Calendar class="size-4 md:size-4.5 mb-0.5 md:mb-0 text-muted-foreground" />
        <p
          class="text-[14px] md:text-[15px] transition-all duration-300"
          :class="task.is_completed ? 'text-muted-foreground/60' : 'text-muted-foreground'"
        >
          {{ df.format(new Date(task.due_date)) }}
        </p>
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
