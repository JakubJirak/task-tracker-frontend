<script setup lang="ts">
import AddReminderDialog from '@/components/reminder/AddReminderDialog.vue'
import { Bell } from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
import { useQuery } from '@tanstack/vue-query'
import { eventsIndexOptions } from '@/client/@tanstack/vue-query.gen'
import ReminderLi from '@/components/reminder/ReminderLi.vue'

const { data: reminders } = useQuery({
  ...eventsIndexOptions({ query: { event_type: 'reminder' } }),
})
</script>

<template>
  <div class="px-8 py-2">
    <div class="flex">
      <div class="flex-1">
        <div class="flex gap-3 items-center mb-2">
          <Bell class="size-6.5" />
          <h3 class="text-[26px] font-semibold">Události</h3>
        </div>
        <p class="text-muted-foreground text-[15px]">
          Filtrujte události podle tagů, pomocí ... událost upravte nebo odstraňte.
        </p>
      </div>

      <AddReminderDialog />
    </div>

    <Separator class="my-6" />

    <div v-if="reminders" class="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] gap-6">
      <ReminderLi v-for="reminder in reminders.data" :key="reminder.id" :reminder />
    </div>
  </div>
</template>
