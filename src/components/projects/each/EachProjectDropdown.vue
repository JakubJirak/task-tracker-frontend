<script setup lang="ts">
import type { ProjectResource } from '@/client'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu'
import { Trash, Edit, MoreVertical, CircleCheck, CircleX, ListCheck, Layers } from 'lucide-vue-next'
import { ref } from 'vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import {
  projectsCompleteMutation,
  projectsDestroyMutation,
  projectsReopenMutation,
  projectsShowQueryKey,
} from '@/client/@tanstack/vue-query.gen'
import { Button } from '@/components/ui/button'
import EachProjectEditDialog from './EachProjectEditDialog.vue'
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue'
import { useRouter } from 'vue-router'
import AddTaskDialog from '../tasks/AddTaskDialog.vue'
import AddSubprojectDialog from '../sub/AddSubprojectDialog.vue'

const isAddTaskOpen = ref(false)
const isAddSubprojectOpen = ref(false)

const { project } = defineProps<{
  project: ProjectResource
}>()

const queryClient = useQueryClient()
const router = useRouter()

const deleteProjectMut = useMutation({
  ...projectsDestroyMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: project.id } }),
    })
    router.back()
  },
})

const completeProjectMut = useMutation({
  ...projectsCompleteMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: project.id } }),
    })
  },
})

const reopenProjectMut = useMutation({
  ...projectsReopenMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: project.id } }),
    })
  },
})

const completeProject = () => {
  completeProjectMut.mutate({
    path: { project: project.id },
  })
}

const reopenProject = () => {
  reopenProjectMut.mutate({
    path: { project: project.id },
  })
}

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
      <Button variant="outline" class="size-8 md:size-10">
        <MoreVertical class="" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent class="w-56" align="start">
      <DropdownMenuGroup>
        <DropdownMenuItem class="min-[1200px]:hidden" @click="isAddTaskOpen = true">
          <div class="flex items-center gap-2"><ListCheck /> Přidat úkol</div>
        </DropdownMenuItem>

        <DropdownMenuItem class="min-[1200px]:hidden" @click="isAddSubprojectOpen = true">
          <div class="flex items-center gap-2"><Layers /> Přidat podprojekt</div>
        </DropdownMenuItem>

        <DropdownMenuSeparator class="min-[1200px]:hidden" />

        <DropdownMenuItem @click="isOpen = true">
          <div class="flex items-center gap-2"><Edit /> Upravit</div>
        </DropdownMenuItem>
        <DropdownMenuItem v-if="project.is_completed" @click="reopenProject">
          <div class="flex items-center gap-2"><CircleX /> Znovu otevřít</div>
        </DropdownMenuItem>
        <DropdownMenuItem v-if="!project.is_completed" @click="completeProject">
          <div class="flex items-center gap-2"><CircleCheck /> Splnit</div>
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" class="" @click="isDeleteDialogOpen = true">
          <div class="flex items-center gap-2">
            <Trash class="mb-0.5 text-destructive" /> Odstranit
          </div>
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>
  <EachProjectEditDialog v-model:is-open="isOpen" :project />
  <AddTaskDialog v-model:open="isAddTaskOpen" />
  <AddSubprojectDialog v-model:open="isAddSubprojectOpen" />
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
