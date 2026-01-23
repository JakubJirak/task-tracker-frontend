<script setup lang="ts">
import { tasksIndexOptions } from '@/client/@tanstack/vue-query.gen'
import type { TaskResource } from '@/client'
import AddTaskDialog from '@/components/tasks/AddTaskDialog.vue'
import TaskLi from '@/components/tasks/TaskLi.vue'
import { Separator } from '@/components/ui/separator'
import { useQuery } from '@tanstack/vue-query'
import { Book, BookCheck, CalendarX2, ListCheck } from 'lucide-vue-next'

const { data: tasksData } = useQuery({
  ...tasksIndexOptions(),
})

const tasks = tasksData as unknown as {
  completed: Array<TaskResource>
  nonCompletedNoDate: Array<TaskResource>
  nonCompletedWithDate: Array<TaskResource>
}
</script>

<template>
  <div class="px-8 py-2">
    <div class="flex">
      <div class="flex-1">
        <div class="flex gap-3 items-center mb-2">
          <ListCheck class="size-6.5" />
          <h2 class="text-[26px] font-semibold">Úkoly</h2>
        </div>
        <p class="text-muted-foreground text-[15px]">
          Klikněte na tag pro možnosti úpravy nebo smazání.
        </p>
      </div>

      <AddTaskDialog />
    </div>

    <Separator class="my-6" />

    <div v-if="tasks" class="space-y-10">
      <div v-if="tasks.nonCompletedNoDate.length > 0" class="flex flex-col gap-3">
        <div class="flex gap-2 items-center">
          <Book class="size-5" />
          <h3 class="text-lg font-semibold">Nesplněné</h3>
        </div>
        <div class="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] gap-6">
          <TaskLi v-for="task in tasks.nonCompletedNoDate" :key="task.id" :task />
        </div>
      </div>

      <div v-if="tasks.nonCompletedWithDate.length > 0" class="flex flex-col gap-3">
        <div class="flex gap-2 items-center">
          <CalendarX2 class="size-5" />
          <h3 class="text-lg font-semibold">Nesplněné s datem</h3>
        </div>
        <div class="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] gap-6">
          <TaskLi v-for="task in tasks.nonCompletedWithDate" :key="task.id" :task />
        </div>
      </div>

      <div v-if="tasks.completed.length > 0" class="flex flex-col gap-3">
        <div class="flex gap-2 items-center">
          <BookCheck class="size-5" />
          <h3 class="text-lg font-semibold">Splněné</h3>
        </div>
        <div class="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] gap-6">
          <TaskLi v-for="task in tasks.completed" :key="task.id" :task />
        </div>
      </div>
    </div>
  </div>
</template>
