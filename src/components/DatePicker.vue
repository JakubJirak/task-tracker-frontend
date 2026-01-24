<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import { DateFormatter, getLocalTimeZone, today } from '@internationalized/date'

import { CalendarIcon } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { computed } from 'vue'

const props = defineProps<{
  modelValue?: DateValue
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: DateValue | undefined]
}>()

const defaultPlaceholder = today(getLocalTimeZone())

const df = new DateFormatter('cs-CZ', {
  dateStyle: 'long',
})

const date = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>

<template>
  <Popover v-slot="{ close }">
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        :class="cn('w-full justify-start text-left font-normal', !date && 'text-muted-foreground')"
      >
        <CalendarIcon />
        {{ date ? df.format(date.toDate(getLocalTimeZone())) : placeholder || 'Vyberte datum' }}
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0" align="start">
      <Calendar
        v-model="date"
        :default-placeholder="defaultPlaceholder"
        layout="month-and-year"
        locale="cs-CZ"
        initial-focus
        :is-date-disabled="(date) => date.compare(today(getLocalTimeZone())) < 0"
        @update:model-value="close"
      />
    </PopoverContent>
  </Popover>
</template>
