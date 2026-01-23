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
  console.log('Task ID:', task.id, 'New completion state:', value)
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
    class="mb-0 relative transition-all duration-300"
    :class="{
      'opacity-60': task.is_completed,
    }"
  >
    <CardContent class="flex flex-col gap-3">
      <div class="flex gap-3 items-center mb-1">
        <Checkbox :checked="task.is_completed" @update:checked="handleCheckboxChange" />
        <CardTitle
          class="flex-1 max-w-[80%] transition-all duration-300"
          :class="{
            'text-muted-foreground line-through': task.is_completed,
          }"
        >
          {{ task.title }}
        </CardTitle>
        <div v-if="task.tag">
          <div
            class="rounded-full px-3 py-1.5 text-sm font-medium border absolute top-4 right-4"
            :style="{
              borderColor: task.tag.color,
            }"
          >
            {{ task.tag.name }}
          </div>
        </div>
      </div>
      <div v-if="task.due_date" class="flex items-center gap-2">
        <Calendar class="size-4.5 text-muted-foreground" />
        <p
          class="text-[15px] transition-all duration-300"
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
