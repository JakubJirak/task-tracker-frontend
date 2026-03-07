<script setup lang="ts">
import { dashboardOptions } from '@/client/@tanstack/vue-query.gen'
import RemindersTabContent from '@/components/reminder/RemindersTabContent.vue'
import SchoolTabContent from '@/components/school/SchoolTabContent.vue'
import TasksTabContent from '@/components/tasks/TasksTabContent.vue'
import { useQuery } from '@tanstack/vue-query'
import { Bell, Calendar1, CalendarArrowDown, GraduationCap, ListCheck } from 'lucide-vue-next'

const { data } = useQuery({
  ...dashboardOptions(),
})
</script>

<template>
  <div class="px-2 md:px-8 pb-2">
    <div v-if="data" class="space-y-8">
      <div v-if="data.today" class="space-y-7">
        <div class="flex items-center gap-2 mb-4">
          <Calendar1 class="size-5" />
          <h3 class="font-semibold text-xl">Dnes</h3>
        </div>

        <p
          v-if="
            data.today.tasks.length === 0 &&
            data.today.reminders.length === 0 &&
            data.today.school.length === 0
          "
          class="text-muted-foreground"
        >
          Žádné události pro dnešek
        </p>
        <div v-if="data.today.tasks.length > 0" class="">
          <div class="flex items-center gap-1.5 mb-2">
            <ListCheck class="size-5" />
            <p class="text-lg">Úkoly</p>
          </div>
          <TasksTabContent :tasks="data.today.tasks" />
        </div>

        <div v-if="data.today.reminders.length > 0" class="">
          <div class="flex items-center gap-1.5 mb-2">
            <Bell class="size-5" />
            <p class="text-lg">Události</p>
          </div>
          <RemindersTabContent :reminders="data.today.reminders" />
        </div>

        <div v-if="data.today.school.length > 0" class="">
          <div class="flex items-center gap-1.5 mb-2">
            <GraduationCap class="size-5" />
            <p class="text-lg">Škola</p>
          </div>
          <SchoolTabContent :schools="data.today.school" />
        </div>
      </div>

      <div v-if="data.this_week" class="space-y-6">
        <div class="flex items-center gap-2 mb-4">
          <CalendarArrowDown class="size-5" />
          <h3 class="font-semibold text-xl">Tento týden</h3>
        </div>
        <p
          v-if="
            data.this_week.tasks.length === 0 &&
            data.this_week.reminders.length === 0 &&
            data.this_week.school.length === 0
          "
          class="text-muted-foreground"
        >
          Žádné události pro tento týden
        </p>
        <div v-if="data.this_week.tasks.length > 0">
          <div class="flex items-center gap-1.5 mb-2">
            <ListCheck class="size-5" />
            <p class="text-lg">Úkoly</p>
          </div>
          <TasksTabContent :tasks="data.this_week.tasks" />
        </div>

        <div v-if="data.this_week.reminders.length > 0">
          <div class="flex items-center gap-1.5 mb-2">
            <Bell class="size-5" />
            <p class="text-lg">Události</p>
          </div>
          <RemindersTabContent :reminders="data.this_week.reminders" />
        </div>

        <div v-if="data.this_week.school.length > 0">
          <div class="flex items-center gap-1.5 mb-2">
            <GraduationCap class="size-5" />
            <p class="text-lg">Škola</p>
          </div>
          <SchoolTabContent :schools="data.this_week.school" />
        </div>
      </div>
    </div>
  </div>
</template>
