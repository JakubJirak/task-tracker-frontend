<script setup lang="ts">
import AddReminderDialog from '@/components/reminder/AddReminderDialog.vue'
import {
  Calendar1,
  CalendarArrowDown,
  CalendarArrowUp,
  CalendarCheck2,
  CalendarClock,
  Bell,
} from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
import { useQuery } from '@tanstack/vue-query'
import { eventsIndexOptions } from '@/client/@tanstack/vue-query.gen'
import ReminderLi from '@/components/reminder/ReminderLi.vue'
import Accordion from '@/components/ui/accordion/Accordion.vue'
import AccordionItem from '@/components/ui/accordion/AccordionItem.vue'
import AccordionTrigger from '@/components/ui/accordion/AccordionTrigger.vue'
import AccordionContent from '@/components/ui/accordion/AccordionContent.vue'
import type { EventResource } from '@/client/types.gen'

const { data: remindersData, isLoading } = useQuery({
  ...eventsIndexOptions({ query: { event_type: 'reminder' } }),
})

const reminders = remindersData as unknown as {
  before: Array<EventResource>
  today: Array<EventResource>
  thisWeek: Array<EventResource>
  nextWeek: Array<EventResource>
  later: Array<EventResource>
}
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

    <Accordion
      v-if="!isLoading"
      type="multiple"
      collapsible
      :default-value="['today', 'thisWeek', 'nextWeek']"
    >
      <AccordionItem v-if="!reminders || reminders.today.length > 0" value="today">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <Calendar1 class="size-5" />
            <h3 class="text-lg font-semibold">
              Dnes <span v-if="reminders">({{ reminders.today.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="reminders" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <ReminderLi v-for="reminder in reminders.today" :key="reminder.id" :reminder />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem v-if="!reminders || reminders.thisWeek.length > 0" value="thisWeek">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <CalendarArrowDown class="size-5" />
            <h3 class="text-lg font-semibold">
              Tento týden <span v-if="reminders">({{ reminders.thisWeek.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="reminders" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <ReminderLi v-for="reminder in reminders.thisWeek" :key="reminder.id" :reminder />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem v-if="!reminders || reminders.nextWeek.length > 0" value="nextWeek">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <CalendarArrowUp class="size-5" />
            <h3 class="text-lg font-semibold">
              Příští týden <span v-if="reminders">({{ reminders.nextWeek.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="reminders" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <ReminderLi v-for="reminder in reminders.nextWeek" :key="reminder.id" :reminder />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem v-if="!reminders || reminders.later.length > 0" value="later">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <CalendarClock class="size-5" />
            <h3 class="text-lg font-semibold">
              Pozdější <span v-if="reminders">({{ reminders.later.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="reminders" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <ReminderLi v-for="reminder in reminders.later" :key="reminder.id" :reminder />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem v-if="!reminders || reminders.before.length > 0" value="before">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <CalendarCheck2 class="size-5" />
            <h3 class="text-lg font-semibold">
              Předešlé události <span v-if="reminders">({{ reminders.before.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="reminders" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <ReminderLi v-for="reminder in reminders.before" :key="reminder.id" :reminder />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  </div>
</template>
