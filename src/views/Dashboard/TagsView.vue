<script setup lang="ts">
import type { TagResource } from '@/client'
import { tagsIndexOptions } from '@/client/@tanstack/vue-query.gen'
import AddTagDialog from '@/components/tags/AddTagDialog.vue'
import TagCategory from '@/components/tags/TagCategory.vue'
import Separator from '@/components/ui/separator/Separator.vue'
import { useQuery } from '@tanstack/vue-query'
import { Bell, Folder, GraduationCap, ListCheck, Tag } from 'lucide-vue-next'

const { data: tags, isLoading } = useQuery({
  ...tagsIndexOptions(),
})

const hasCategorizedTags = (
  data: typeof tags.value,
): data is {
  project: Array<TagResource>
  reminder: Array<TagResource>
  school: Array<TagResource>
  task: Array<TagResource>
} => {
  return data !== undefined && 'project' in data
}
</script>

<template>
  <div class="px-8 py-2">
    <div class="flex">
      <div class="flex-1">
        <div class="flex gap-2 items-center mb-3">
          <Tag class="size-6.5" />
          <h3 class="text-[26px] font-semibold">Tagy</h3>
        </div>
        <p class="text-muted-foreground text-[15px]">
          Klikněte na tag pro možnosti úpravy nebo smazání.
        </p>
      </div>

      <AddTagDialog />
    </div>

    <Separator class="my-6" />

    <div v-if="tags && hasCategorizedTags(tags) && !isLoading" class="space-y-8 lg:space-y-10">
      <TagCategory title="Projekty" :icon="Folder" :tags="tags.project" />
      <TagCategory title="Úkoly" :icon="ListCheck" :tags="tags.task" />
      <TagCategory title="Události" :icon="Bell" :tags="tags.reminder" />
      <TagCategory title="Škola" :icon="GraduationCap" :tags="tags.school" />
    </div>
  </div>
</template>
