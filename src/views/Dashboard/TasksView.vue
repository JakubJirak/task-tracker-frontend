<script setup lang="ts">
import { tasksIndexOptions } from '@/client/@tanstack/vue-query.gen'
import type { TaskResource } from '@/client'
import AddTaskDialog from '@/components/tasks/AddTaskDialog.vue'
import TaskLi from '@/components/tasks/TaskLi.vue'
import { Separator } from '@/components/ui/separator'
import { useQuery } from '@tanstack/vue-query'
import { Book, BookCheck, CalendarX2, ListCheck } from 'lucide-vue-next'
import Accordion from '@/components/ui/accordion/Accordion.vue'
import AccordionItem from '@/components/ui/accordion/AccordionItem.vue'
import AccordionTrigger from '@/components/ui/accordion/AccordionTrigger.vue'
import AccordionContent from '@/components/ui/accordion/AccordionContent.vue'

const { data: tasksData, isLoading } = useQuery({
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

    <Accordion v-if="!isLoading" type="multiple" collapsible :default-value="['nesplnene', 'date']">
      <AccordionItem class="my-3" value="nesplnene">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <Book class="size-5" />
            <h3 class="text-lg font-semibold">
              Nesplněné <span v-if="tasks">({{ tasks.nonCompletedNoDate.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div
            v-if="!tasks || tasks.nonCompletedNoDate.length === 0"
            class="py-4 text-muted-foreground"
          >
            Žádné nesplněné úkoly bez data.
          </div>
          <div v-else-if="tasks" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <TaskLi v-for="task in tasks.nonCompletedNoDate" :key="task.id" :task />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem class="my-3" value="date">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <CalendarX2 class="size-5" />
            <h3 class="text-lg font-semibold">
              Nesplněné s datem <span v-if="tasks">({{ tasks.nonCompletedWithDate.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div
            v-if="!tasks || tasks.nonCompletedWithDate.length === 0"
            class="py-4 text-muted-foreground"
          >
            Žádné nesplněné úkoly s datem.
          </div>
          <div v-else-if="tasks" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <TaskLi v-for="task in tasks.nonCompletedWithDate" :key="task.id" :task />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem class="my-3" value="splnene">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <BookCheck class="size-5" />
            <h3 class="text-lg font-semibold">
              Splněné <span v-if="tasks">({{ tasks.completed.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="!tasks || tasks.completed.length === 0" class="py-4 text-muted-foreground">
            Žádné splněné úkoly.
          </div>
          <div v-else-if="tasks" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <TaskLi v-for="task in tasks.completed" :key="task.id" :task />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>

    <!-- <div v-if="tasks" class="space-y-10">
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
    </div> -->
  </div>
</template>
