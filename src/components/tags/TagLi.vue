<script setup lang="ts">
import type { TagResource } from '@/client'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu'
import { Trash, Edit } from 'lucide-vue-next'
import EditTagDialog from './EditTagDialog.vue'
import { ref } from 'vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { tagsDestroyMutation, tagsIndexQueryKey } from '@/client/@tanstack/vue-query.gen'
import ConfirmDialog from '../ui/ConfirmDialog.vue'

const { tag } = defineProps<{
  tag: TagResource
}>()

const isOpen = ref(false)
const queryClient = useQueryClient()
const isDeleteDialogOpen = ref(false)

const deleteMut = useMutation({
  ...tagsDestroyMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: tagsIndexQueryKey() })
  },
})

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
        class="inline-flex items-center bg-input/30 hover:bg-input/50 gap-1 md:gap-2 border-input border rounded-full pl-2 pr-2.5 md:pl-3.5 md:pr-4 py-2 text-xs md:text-sm"
      >
        <div class="size-2.5 rounded-full" :style="{ backgroundColor: tag.color }" />
        <p>{{ tag.name }}</p>
      </div></DropdownMenuTrigger
    >
    <DropdownMenuContent class="w-56" align="start">
      <DropdownMenuGroup>
        <DropdownMenuItem @click="isOpen = true">
          <div class="flex items-center gap-2"><Edit /> Upravit</div>
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" class="" @click="isDeleteDialogOpen = true">
          <div class="flex items-center gap-2">
            <Trash class="mb-0.5 text-destructive" /> Odstranit
          </div>
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>
  <EditTagDialog v-model:is-open="isOpen" :tag="tag" />
  <ConfirmDialog
    v-model:open="isDeleteDialogOpen"
    title="Opravdu chcete odstranit tag?"
    description="Tato akce je nevratná. Tag bude trvale odstraněn."
    cancel-text="Zrušit"
    confirm-text="Odstranit"
    variant="destructive"
    @confirm="deleteTag"
  />
</template>
