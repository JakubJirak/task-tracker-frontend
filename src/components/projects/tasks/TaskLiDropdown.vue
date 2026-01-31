<script setup lang="ts">
import type { ProjectTaskResource } from '@/client'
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
import {
  projectsShowQueryKey,
  projectsTasksDestroyMutation,
} from '@/client/@tanstack/vue-query.gen'
import EditTaskDialog from './EditTaskDialog.vue'

const { task } = defineProps<{
  task: ProjectTaskResource
}>()

const queryClient = useQueryClient()

const deleteTaskMut = useMutation({
  ...projectsTasksDestroyMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: Number(task.project_id) } }),
    })
  },
})

const isOpen = ref(false)

const deleteSchool = () => {
  deleteTaskMut.mutate({
    path: { project: task.project_id, task: task.id as unknown as string },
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
        <DropdownMenuItem variant="destructive" class="" @click="deleteSchool">
          <div class="flex items-center gap-2">
            <Trash class="mb-0.5 text-destructive" /> Odstranit
          </div>
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>
  <EditTaskDialog v-model:is-open="isOpen" :task />
</template>
