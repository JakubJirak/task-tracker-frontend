<script setup lang="ts">
import { tasksIndexOptions } from '@/client/@tanstack/vue-query.gen'
import type { TaskResource } from '@/client'
import AddTaskDialog from '@/components/tasks/AddTaskDialog.vue'
import TasksTabContent from '@/components/tasks/TasksTabContent.vue'
import { useQuery } from '@tanstack/vue-query'
import { Book, BookCheck, CalendarX2, ListCheck, List } from 'lucide-vue-next'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { computed } from 'vue'

const { data: tasksData, isLoading } = useQuery({
  ...tasksIndexOptions(),
})

const tasks = tasksData as unknown as {
  completed: Array<TaskResource>
  nonCompletedNoDate: Array<TaskResource>
  nonCompletedWithDate: Array<TaskResource>
}

const allTasks = computed(() => {
  if (!tasksData || !tasksData.value) return []
  const data = tasksData.value as {
    completed: Array<TaskResource>
    nonCompletedNoDate: Array<TaskResource>
    nonCompletedWithDate: Array<TaskResource>
  }
  if (!data.nonCompletedNoDate || !data.nonCompletedWithDate) return []
  return [...data.nonCompletedNoDate, ...data.nonCompletedWithDate]
})
</script>

<template>
  <div class="px-2 md:px-8 pb-2">
    <div class="flex items-center px-2 md:px-0">
      <div class="flex-1">
        <div class="flex gap-2 md:gap-3 items-center">
          <ListCheck class="size-5.5 mb-0.5 md:size-6.5" />
          <h2 class="text-lg md:text-[26px] font-semibold">Úkoly</h2>
        </div>
        <!-- <p class="text-muted-foreground text-[15px]">
          Klikněte na tag pro možnosti úpravy nebo smazání.
        </p> -->
      </div>

      <AddTaskDialog />
    </div>

    <Tabs v-if="!isLoading" default-value="all" class="w-full -mt-4 md:mt-0 pb-8">
      <TabsList
        class="max-md:w-full flex mt-8 h-auto bg-transparent p-0 pb-px border-b border-border rounded-none"
      >
        <TabsTrigger
          value="all"
          class="max-md:w-1/4 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-1 md:-mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-2 md:px-4"
        >
          <List class="hidden min-[400px]:block size-4" />
          <span>Všechny</span>
        </TabsTrigger>
        <TabsTrigger
          value="without-date"
          class="max-md:w-1/4 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-2 md:px-4"
        >
          <Book class="hidden min-[400px]:block size-4" />
          <span>Bez data</span>
        </TabsTrigger>
        <TabsTrigger
          value="with-date"
          class="max-md:w-1/4 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-2 md:px-4"
        >
          <CalendarX2 class="hidden min-[400px]:block size-4" />
          <span>S datem</span>
        </TabsTrigger>
        <TabsTrigger
          value="completed"
          class="max-md:w-1/4 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-2 md:px-4"
        >
          <BookCheck class="hidden min-[400px]:block size-4" />
          <span>Splněné</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all" class="mt-1 md:mt-6">
        <TasksTabContent :tasks="allTasks" empty-message="Žádné úkoly." />
      </TabsContent>

      <TabsContent value="without-date" class="mt-1 md:mt-6">
        <TasksTabContent
          :tasks="tasks?.nonCompletedNoDate || []"
          empty-message="Žádné nesplněné úkoly bez data."
        />
      </TabsContent>

      <TabsContent value="with-date" class="mt-1 md:mt-6">
        <TasksTabContent
          :tasks="tasks?.nonCompletedWithDate || []"
          empty-message="Žádné nesplněné úkoly s datem."
        />
      </TabsContent>

      <TabsContent value="completed" class="mt-1 md:mt-6">
        <TasksTabContent :tasks="tasks?.completed || []" empty-message="Žádné splněné úkoly." />
      </TabsContent>
    </Tabs>
  </div>
</template>
