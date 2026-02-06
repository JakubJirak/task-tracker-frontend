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
    before: Array<EventResource>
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

    <Tabs v-if="!isLoading" default-value="all" class="w-full pb-8">
      <TabsList class="flex mt-8 h-auto bg-transparent p-0 border-b border-border rounded-none">
        <TabsTrigger
          value="all"
          class="flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary"
        >
          <CalendarRange class="size-4" />
          <span>Všechny</span>
        </TabsTrigger>
        <TabsTrigger
          value="this-week"
          class="flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary"
        >
          <CalendarArrowDown class="size-4" />
          <span>Tento týden</span>
        </TabsTrigger>
        <TabsTrigger
          value="next-week"
          class="flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary"
        >
          <CalendarArrowUp class="size-4" />
          <span>Příští týden</span>
        </TabsTrigger>
        <TabsTrigger
          value="later"
          class="flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-px data-[state=active]:text-primary"
        >
          <CalendarClock class="size-4" />
          <span>Pozdější</span>
        </TabsTrigger>
        <TabsTrigger
          value="before"
          class="flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary"
        >
          <CalendarCheck2 class="size-4" />
          <span>Předešlé</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all" class="mt-6">
        <RemindersTabContent :groups="allReminderGroups" empty-message="Žádné události." />
      </TabsContent>

      <TabsContent value="this-week" class="mt-6">
        <RemindersTabContent
          :reminders="thisWeekReminders"
          empty-message="Žádné události tento týden."
        />
      </TabsContent>

      <TabsContent value="next-week" class="mt-6">
        <RemindersTabContent
          :reminders="reminders?.nextWeek || []"
          empty-message="Žádné události příští týden."
        />
      </TabsContent>

      <TabsContent value="later" class="mt-6">
        <RemindersTabContent
          :reminders="reminders?.later || []"
          empty-message="Žádné pozdější události."
        />
      </TabsContent>

      <TabsContent value="before" class="mt-6">
        <RemindersTabContent
          :reminders="reminders?.before || []"
          empty-message="Žádné předešlé události."
        />
      </TabsContent>
    </Tabs>
  </div>
</template>
