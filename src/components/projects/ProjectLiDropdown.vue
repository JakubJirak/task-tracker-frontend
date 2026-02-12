<script setup lang="ts">
import type { ProjectResource } from '@/client'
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
import { projectsDestroyMutation, projectsIndexQueryKey } from '@/client/@tanstack/vue-query.gen'
import EditProjectDialog from './EditProjectDialog.vue'
import ConfirmDialog from '../ui/ConfirmDialog.vue'

const { project } = defineProps<{
  project: ProjectResource
}>()

const queryClient = useQueryClient()

const deleteProjectMut = useMutation({
  ...projectsDestroyMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: projectsIndexQueryKey() })
  },
})

const isOpen = ref(false)
const isDeleteDialogOpen = ref(false)

const deleteSchool = () => {
  deleteProjectMut.mutate({
    path: { project: project.id },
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
  <EditProjectDialog v-model:is-open="isOpen" :project />
  <ConfirmDialog
    v-model:open="isDeleteDialogOpen"
    title="Opravdu chcete odstranit projekt?"
    description="Tato akce je nevratná. Projekt a všechny jeho úkoly a podprojekty budou trvale odstraněny."
    cancel-text="Zrušit"
    confirm-text="Odstranit"
    variant="destructive"
    @confirm="deleteSchool"
  />
</template>
