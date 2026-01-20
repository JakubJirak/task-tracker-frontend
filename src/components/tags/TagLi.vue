<script setup lang="ts">
import type { TagResource } from '@/client'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu'
import { Trash, Edit } from 'lucide-vue-next'
import EditTagDialog from './EditTagDialog.vue'
import { ref } from 'vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { tagsDestroyMutation, tagsIndexQueryKey } from '@/client/@tanstack/vue-query.gen'

const { tag } = defineProps<{
  tag: TagResource
}>()

const isOpen = ref(false)
const queryClient = useQueryClient()

const deleteMut = useMutation({
  ...tagsDestroyMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: tagsIndexQueryKey() })
  },
})
// TODO: delete only orphaned tags
const deleteTag = () => {
  deleteMut.mutate({
    path: { tag: tag.id },
  })
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger>
      <div
        class="inline-flex items-center bg-input/30 gap-2 border-input border rounded-full pl-3.5 pr-4 py-2 text-sm"
      >
        <div class="size-3 rounded-full" :style="{ backgroundColor: tag.color }" />
        <p>{{ tag.name }}</p>
      </div></DropdownMenuTrigger
    >
    <DropdownMenuContent class="w-56" align="start">
      <DropdownMenuLabel>{{ tag.name }}</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem @click="isOpen = true">
          <div class="flex items-center gap-2"><Edit /> Upravit</div>
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" class="" @click="deleteTag">
          <div class="flex items-center gap-2">
            <Trash class="mb-0.5 text-destructive" /> Odstranit
          </div>
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>
  <EditTagDialog v-model:is-open="isOpen" :tag="tag" />
</template>
