<script setup lang="ts">
import type { EventResource } from '@/client'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu'
import { Trash, Edit, MoreHorizontal } from 'lucide-vue-next'
import { ref } from 'vue'
import EditSchoolDialog from './EditSchoolDialog.vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { eventsDestroyMutation, eventsIndexQueryKey } from '@/client/@tanstack/vue-query.gen'
import ConfirmDialog from '../ui/ConfirmDialog.vue'

const { school } = defineProps<{
  school: EventResource
}>()

const queryClient = useQueryClient()

const deleteSchoolMut = useMutation({
  ...eventsDestroyMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: eventsIndexQueryKey() })
  },
})

const isOpen = ref(false)
const isDeleteDialogOpen = ref(false)

const deleteSchool = () => {
  deleteSchoolMut.mutate({
    path: { event: school.id },
  })
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger class="flex items-end">
      <MoreHorizontal class="size-5 text-muted-foreground hover:text-foreground cursor-pointer" />
    </DropdownMenuTrigger>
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
  <EditSchoolDialog v-model:is-open="isOpen" :school="school" />
  <ConfirmDialog
    v-model:open="isDeleteDialogOpen"
    title="Opravdu chcete odstranit událost?"
    description="Tato akce je nevratná. Událost bude trvale odstraněna."
    cancel-text="Zrušit"
    confirm-text="Odstranit"
    variant="destructive"
    @confirm="deleteSchool"
  />
</template>
