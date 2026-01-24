<script setup lang="ts">
import type { EventResource } from '@/client'
import { DateFormatter } from '@internationalized/date'
import Card from '../ui/card/Card.vue'
import CardContent from '../ui/card/CardContent.vue'
import CardTitle from '../ui/card/CardTitle.vue'
import { Calendar } from 'lucide-vue-next'
import ReminderLiDropdown from './ReminderLiDropdown.vue'

const { reminder } = defineProps<{
  reminder: EventResource
}>()

const df = new DateFormatter('cs-CZ', {
  dateStyle: 'long',
})
</script>

<template>
  <Card class="mb-0 transition-all duration-300 pt-4 pb-5">
    <CardContent class="flex flex-col gap-3 px-4">
      <div class="flex gap-3 items-center flex-wrap">
        <CardTitle class="flex-1 min-w-0">
          {{ reminder.title }}
        </CardTitle>
        <div
          v-if="reminder.tag"
          class="rounded-full px-2.5 py-1 text-[13px] font-medium border"
          :style="{
            borderColor: reminder.tag.color,
          }"
        >
          {{ reminder.tag.name }}
        </div>
      </div>
      <div class="flex items-center gap-2 -mt-2 mb-1">
        <Calendar class="size-4.5 text-muted-foreground" />
        <p class="text-[15px] text-muted-foreground">
          {{ df.format(new Date(reminder.due_date)) }}
        </p>
      </div>
      <div class="flex items-end gap-2">
        <p class="flex-1">{{ reminder.description }}</p>
        <ReminderLiDropdown :reminder />
      </div>
    </CardContent>
  </Card>
</template>
