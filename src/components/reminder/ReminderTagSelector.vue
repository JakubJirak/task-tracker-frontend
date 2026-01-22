<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useQuery } from '@tanstack/vue-query'
import { tagsIndexOptions } from '@/client/@tanstack/vue-query.gen'
import type { TagResource } from '@/client'
import { computed } from 'vue'
import { Check, ChevronsUpDown } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

const props = defineProps<{
  modelValue: number | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number | null]
}>()

const { data: tags, isLoading } = useQuery({
  ...tagsIndexOptions({
    query: { tags_type: 'reminder' },
  }),
})

const reminderTags = computed(() => {
  if (!tags.value) return []
  // When filtered by tags_type, the response is { data: Array<TagResource> }
  if ('data' in tags.value && Array.isArray(tags.value.data)) {
    return tags.value.data as TagResource[]
  }
  return []
})

const selectedTag = computed(() => {
  if (props.modelValue === null) return null
  return reminderTags.value.find((tag) => tag.id === props.modelValue)
})

const selectTag = (tagId: number) => {
  emit('update:modelValue', tagId)
}

const clearTag = () => {
  emit('update:modelValue', null)
}
</script>

<template>
  <Popover v-slot="{ close }">
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        role="combobox"
        class="justify-between font-normal"
        :class="cn(!selectedTag && 'text-muted-foreground')"
      >
        <div v-if="selectedTag" class="flex items-center gap-2">
          <div class="size-3 rounded-full" :style="{ backgroundColor: selectedTag.color }" />
          <span>{{ selectedTag.name }}</span>
        </div>
        <span v-else>Vyberte tag</span>
        <ChevronsUpDown class="ml-2 h-4 w-4 shrink-0 opacity-50" />
      </Button>
    </PopoverTrigger>
    <PopoverContent class="p-0" align="start">
      <div class="max-h-75 overflow-y-auto p-1 space-y-1">
        <div v-if="isLoading" class="p-2 text-sm text-muted-foreground">Načítání...</div>
        <div v-else-if="reminderTags.length === 0" class="p-2 text-sm text-muted-foreground">
          Žádné tagy k dispozici
        </div>
        <template v-else>
          <button
            v-if="selectedTag"
            @click="
              () => {
                clearTag()
                close()
              }
            "
            class="relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground"
          >
            <span class="text-muted-foreground">Žádný tag</span>
          </button>
          <button
            v-for="tag in reminderTags"
            :key="tag.id"
            @click="
              () => {
                selectTag(tag.id)
                close()
              }
            "
            :class="
              cn(
                'relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground',
                selectedTag?.id === tag.id && 'bg-accent text-accent-foreground',
              )
            "
          >

            <div class="flex items-center gap-2 flex-1">
              <div class="size-3 rounded-full" :style="{ backgroundColor: tag.color }" />
              <span>{{ tag.name }}</span>
            </div>
            <Check
              :class="
                cn(
                  'mr-2 h-4 w-4',
                  selectedTag?.id === tag.id ? 'opacity-100' : 'opacity-0',
                )
              "
            />
          </button>
        </template>
      </div>
    </PopoverContent>
  </Popover>
</template>
