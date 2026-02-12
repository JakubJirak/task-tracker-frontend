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
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { eventsDestroyMutation, eventsIndexQueryKey } from '@/client/@tanstack/vue-query.gen'
import EditReminderDialog from './EditReminderDialog.vue'
import ConfirmDialog from '../ui/ConfirmDialog.vue'

const { reminder } = defineProps<{
  reminder: EventResource
}>()

const queryClient = useQueryClient()

const deleteReminderMut = useMutation({
  ...eventsDestroyMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: eventsIndexQueryKey() })
  },
})

const isOpen = ref(false)
const isDeleteDialogOpen = ref(false)

const deleteReminder = () => {
  deleteReminderMut.mutate({
    path: { event: reminder.id },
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
  <EditReminderDialog v-model:is-open="isOpen" :reminder />
  <ConfirmDialog
    v-model:open="isDeleteDialogOpen"
    title="Opravdu chcete odstranit událost?"
    description="Tato akce je nevratná. Událost bude trvale odstraněna."
    cancel-text="Zrušit"
    confirm-text="Odstranit"
    variant="destructive"
    @confirm="deleteReminder"
  />
</template>
