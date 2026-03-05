<script setup lang="ts">
import type { EventResource } from '@/client'
import ReminderLi from '@/components/reminder/ReminderLi.vue'
import type { FunctionalComponent } from 'vue'

interface ReminderGroup {
  title: string
  icon?: FunctionalComponent
  reminders: Array<EventResource>
}

interface Props {
  reminders?: Array<EventResource>
  groups?: Array<ReminderGroup>
  emptyMessage?: string
}

const props = withDefaults(defineProps<Props>(), {
  emptyMessage: 'Žádné události.',
})
</script>

<template>
  <!-- Grouped display -->
  <div v-if="props.groups">
    <div
      v-if="groups!.every((g) => !g.reminders || g.reminders.length === 0)"
      class="py-8 text-center text-muted-foreground"
    >
      {{ emptyMessage }}
    </div>
    <template v-else v-for="(group, index) in groups" :key="index">
      <div v-if="group.reminders && group.reminders.length > 0" class="mb-8 last:mb-0">
        <div class="flex gap-2 items-center mb-4">
          <component v-if="group.icon" :is="group.icon" class="size-5" />
          <h3 class="text-lg font-semibold">
            {{ group.title }} <span class="text-sm">({{ group.reminders.length }}x)</span>
          </h3>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
          <ReminderLi v-for="reminder in group.reminders" :key="reminder.id" :reminder />
        </div>
      </div>
    </template>
  </div>

  <!-- Flat display -->
  <div v-else>
    <div v-if="!reminders || reminders.length === 0" class="py-8 text-center text-muted-foreground">
      {{ emptyMessage }}
    </div>
    <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
      <ReminderLi v-for="reminder in reminders" :key="reminder.id" :reminder />
    </div>
  </div>
</template>
