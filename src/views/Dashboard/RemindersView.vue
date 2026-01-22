<script setup lang="ts">
import AddReminderDialog from '@/components/reminder/AddReminderDialog.vue'
import { Bell } from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
import { useQuery } from '@tanstack/vue-query';
import { eventsIndexOptions } from '@/client/@tanstack/vue-query.gen';

const {data: reminders} = useQuery({
  ...eventsIndexOptions({ query: { event_type: 'reminder' } }),
})
</script>

<template>
  <div class="px-8 py-2">
    <div class="flex">
      <div class="flex-1">
        <div class="flex gap-3 items-center mb-3">
          <Bell class="size-6.5" />
          <h3 class="text-[26px] font-semibold">Události</h3>
        </div>
        <p class="text-muted-foreground text-[15px]">
          Klikněte na tag pro možnosti úpravy nebo smazání.
        </p>
      </div>

      <AddReminderDialog />
    </div>

    <Separator class="my-6" />

    <div class="space-y-8 lg:space-y-10">
      <pre v-if="reminders">{{ reminders }}</pre>
    </div>
  </div>
</template>
