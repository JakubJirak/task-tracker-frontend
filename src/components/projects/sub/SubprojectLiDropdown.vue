<script setup lang="ts">
import { type ProjectResource } from '@/client'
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
import { projectsDestroyMutation, projectsShowQueryKey } from '@/client/@tanstack/vue-query.gen'
import EditProjectDialog from './EditSubprojectDialog.vue'
import { useRoute } from 'vue-router'

const { project } = defineProps<{
  project: ProjectResource
}>()

const queryClient = useQueryClient()
const route = useRoute()
const projectId = Number(route.params.id)

const deleteProjectMut = useMutation({
  ...projectsDestroyMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: projectsShowQueryKey({ path: { project: projectId } }),
    })
  },
})

const isOpen = ref(false)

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
        <DropdownMenuItem variant="destructive" class="" @click="deleteSchool">
          <div class="flex items-center gap-2">
            <Trash class="mb-0.5 text-destructive" /> Odstranit
          </div>
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>
  <EditProjectDialog v-model:is-open="isOpen" :project />
</template>
