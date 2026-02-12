<script setup lang="ts">
import type { TaskResource } from '@/client'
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
import { tasksDestroyMutation, tasksIndexQueryKey } from '@/client/@tanstack/vue-query.gen'
import EditTaskDialog from './EditTaskDialog.vue'
import ConfirmDialog from '../ui/ConfirmDialog.vue'

const { task } = defineProps<{
  task: TaskResource
}>()

const queryClient = useQueryClient()

const deleteTaskMut = useMutation({
  ...tasksDestroyMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: tasksIndexQueryKey() })
  },
})

const isOpen = ref(false)
const isDeleteDialogOpen = ref(false)

const deleteTask = () => {
  deleteTaskMut.mutate({
    path: { task: task.id },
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
  <EditTaskDialog v-model:is-open="isOpen" :task />
  <ConfirmDialog
    v-model:open="isDeleteDialogOpen"
    title="Opravdu chcete odstranit úkol?"
    description="Tato akce je nevratná. Úkol bude trvale odstraněn."
    cancel-text="Zrušit"
    confirm-text="Odstranit"
    variant="destructive"
    @confirm="deleteTask"
  />
</template>
