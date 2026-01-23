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
  <Card class="mb-0 relative">
    <CardContent>
      <div class="flex gap-4 mb-3 max-w-[80%]">
        <CardTitle class="flex-1">{{ reminder.title }}</CardTitle>
      </div>
      <div v-if="reminder.tag">
        <div
          class="rounded-full px-3 py-1.5 text-sm font-medium border absolute top-4 right-4"
          :style="{
            borderColor: reminder.tag.color,
          }"
        >
          {{ reminder.tag.name }}
        </div>
      </div>
      <div class="flex items-center gap-2">
        <Calendar class="size-4.5 text-muted-foreground" />
        <p class="text-[15px] text-muted-foreground">
          {{ df.format(new Date(reminder.due_date)) }}
        </p>
      </div>
      <div class="flex gap-1 mt-5">
        <p class="flex-1">{{ reminder.description }}</p>
        <ReminderLiDropdown :reminder />
      </div>
    </CardContent>
  </Card>
</template>
