<script setup lang="ts">
import type { ProjectResource } from '@/client'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu'
import { Trash, Edit, MoreVertical } from 'lucide-vue-next'
import { ref } from 'vue'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { projectsDestroyMutation, projectsShowQueryKey } from '@/client/@tanstack/vue-query.gen'
import { Button } from '@/components/ui/button'
import EachProjectEditDialog from './EachProjectEditDialog.vue'
import { useRouter } from 'vue-router'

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
      <Button variant="outline" class="size-10">
        <MoreVertical class="" />
      </Button>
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
  <EachProjectEditDialog v-model:is-open="isOpen" :project />
</template>
