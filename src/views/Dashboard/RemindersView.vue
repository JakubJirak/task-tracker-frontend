<script setup lang="ts">
import AddReminderDialog from '@/components/reminder/AddReminderDialog.vue'
import RemindersTabContent from '@/components/reminder/RemindersTabContent.vue'
import {
  Calendar1,
  CalendarArrowDown,
  CalendarArrowUp,
  CalendarCheck2,
  CalendarClock,
  Bell,
  CalendarRange,
} from 'lucide-vue-next'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useQuery } from '@tanstack/vue-query'
import { eventsIndexOptions } from '@/client/@tanstack/vue-query.gen'
import type { EventResource } from '@/client/types.gen'
import { computed } from 'vue'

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

const allReminderGroups = computed(() => {
  if (!remindersData || !remindersData.value) return []
  const data = remindersData.value as {
    today: Array<EventResource>
    thisWeek: Array<EventResource>
    nextWeek: Array<EventResource>
    later: Array<EventResource>
  }
  return [
    { title: 'Dnes', icon: Calendar1, reminders: data.today || [] },
    { title: 'Tento týden', icon: CalendarArrowDown, reminders: data.thisWeek || [] },
    { title: 'Příští týden', icon: CalendarArrowUp, reminders: data.nextWeek || [] },
    { title: 'Pozdější', icon: CalendarClock, reminders: data.later || [] },
  ]
})

const thisWeekReminders = computed(() => {
  if (!remindersData || !remindersData.value) return []
  const data = remindersData.value as {
    before: Array<EventResource>
    today: Array<EventResource>
    thisWeek: Array<EventResource>
    nextWeek: Array<EventResource>
    later: Array<EventResource>
  }
  return [...(data.today || []), ...(data.thisWeek || [])]
})
</script>

<template>
  <div class="px-2 md:px-8 py-2">
    <div class="flex items-center px-2 md:px-0">
      <div class="flex-1">
        <div class="flex gap-2 md:gap-3 items-center">
          <Bell class="size-5.5 mb-0.5 md:size-6.5" />
          <h3 class="text-lg md:text-[26px] font-semibold">Události</h3>
        </div>
        <!-- <p class="text-muted-foreground text-[15px]">
          Filtrujte události podle tagů, pomocí ... událost upravte nebo odstraňte.
        </p> -->
      </div>

      <AddReminderDialog />
    </div>

    <Tabs v-if="!isLoading" default-value="all" class="w-full -mt-3 md:mt-0 pb-8">
      <TabsList
        class="max-md:w-full flex mt-8 h-auto bg-transparent p-0 pb-px border-b border-border rounded-none"
      >
        <TabsTrigger
          value="all"
          class="max-md:w-1/5 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-1 md:px-4"
        >
          <CalendarRange class="hidden sm:block size-4" />
          <span>Všechny</span>
        </TabsTrigger>
        <TabsTrigger
          value="this-week"
          class="max-md:w-1/5 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-1 md:px-4"
        >
          <CalendarArrowDown class="hidden sm:block size-4" />
          <span class="sm:hidden">Tento týd.</span>
          <span class="hidden sm:block">Tento týden</span>
        </TabsTrigger>
        <TabsTrigger
          value="next-week"
          class="max-md:w-1/5 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-1 md:px-4"
        >
          <CalendarArrowUp class="hidden sm:block size-4" />
          <span class="sm:hidden">Příští týd.</span>
          <span class="hidden sm:block">Příští týden</span>
        </TabsTrigger>
        <TabsTrigger
          value="later"
          class="max-md:w-1/5 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-1 md:px-4"
        >
          <CalendarClock class="hidden sm:block size-4" />
          <span>Pozdější</span>
        </TabsTrigger>
        <TabsTrigger
          value="before"
          class="max-md:w-1/5 justify-center flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary text-sm md:text-base px-1 md:px-4"
        >
          <CalendarCheck2 class="hidden sm:block size-4" />
          <span>Předešlé</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all" class="mt-1 md:mt-6">
        <RemindersTabContent :groups="allReminderGroups" empty-message="Žádné události." />
      </TabsContent>

      <TabsContent value="this-week" class="mt-1 md:mt-6">
        <RemindersTabContent
          :reminders="thisWeekReminders"
          empty-message="Žádné události tento týden."
        />
      </TabsContent>

      <TabsContent value="next-week" class="mt-1 md:mt-6">
        <RemindersTabContent
          :reminders="reminders?.nextWeek || []"
          empty-message="Žádné události příští týden."
        />
      </TabsContent>

      <TabsContent value="later" class="mt-1 md:mt-6">
        <RemindersTabContent
          :reminders="reminders?.later || []"
          empty-message="Žádné pozdější události."
        />
      </TabsContent>

      <TabsContent value="before" class="mt-1 md:mt-6">
        <RemindersTabContent
          :reminders="reminders?.before || []"
          empty-message="Žádné předešlé události."
        />
      </TabsContent>
    </Tabs>
  </div>
</template>
