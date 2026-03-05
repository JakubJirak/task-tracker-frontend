<script setup lang="ts">
import type { TaskResource } from '@/client'
import TaskLi from '@/components/tasks/TaskLi.vue'

interface Props {
  tasks: Array<TaskResource>
  emptyMessage?: string
}

withDefaults(defineProps<Props>(), {
  emptyMessage: 'Žádné úkoly.',
})
</script>

<template>
  <div v-if="!tasks || tasks.length === 0" class="py-8 text-center text-muted-foreground">
    {{ emptyMessage }}
  </div>
  <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
    <TaskLi v-for="task in tasks" :key="task.id" :task />
  </div>
</template>
