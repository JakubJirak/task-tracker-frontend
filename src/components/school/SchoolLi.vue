<script setup lang="ts">
import type { EventResource } from '@/client'
import { DateFormatter } from '@internationalized/date'
import Card from '../ui/card/Card.vue'
import CardContent from '../ui/card/CardContent.vue'
import CardTitle from '../ui/card/CardTitle.vue'
import { Calendar } from 'lucide-vue-next'
import SchoolLiDropdown from './SchoolLiDropdown.vue'

const { school } = defineProps<{
  school: EventResource
}>()

const df = new DateFormatter('cs-CZ', {
  dateStyle: 'long',
})
</script>

<template>
  <Card class="mb-0 relative">
    <CardContent>
      <div class="flex gap-4 mb-3 max-w-[80%]">
        <CardTitle class="flex-1">{{ school.title }}</CardTitle>
      </div>
      <div v-if="school.tag">
        <div
          class="rounded-full px-3 py-1.5 text-sm font-medium border absolute top-4 right-4"
          :style="{
            borderColor: school.tag.color,
          }"
        >
          {{ school.tag.name }}
        </div>
      </div>
      <div class="flex items-center gap-2">
        <Calendar class="size-4.5 text-muted-foreground" />
        <p class="text-[15px] text-muted-foreground">{{ df.format(new Date(school.due_date)) }}</p>
      </div>
      <div class="flex gap-1 mt-5">
        <p class="flex-1">{{ school.description }}</p>
        <SchoolLiDropdown :school="school" />
      </div>
    </CardContent>
  </Card>
</template>
