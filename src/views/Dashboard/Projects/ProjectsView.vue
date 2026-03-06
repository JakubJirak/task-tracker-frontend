<script setup lang="ts">
import { Folder, FolderCheck } from 'lucide-vue-next'
import AddProjectDialog from '@/components/projects/AddProjectDialog.vue'
import ProjectsTabContent from '@/components/projects/ProjectsTabContent.vue'
import { useQuery } from '@tanstack/vue-query'
import { projectsIndexOptions } from '@/client/@tanstack/vue-query.gen'
import type { ProjectResource } from '@/client'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const { data: projectsData, isLoading } = useQuery({
  ...projectsIndexOptions(),
})

const projects = projectsData as unknown as {
  completed: Array<ProjectResource>
  uncompleted: Array<ProjectResource>
}
</script>

<template>
  <div class="px-2 md:px-8 py-2">
    <div class="flex items-center px-2 md:px-0">
      <div class="flex-1">
        <div class="flex gap-2 md:gap-3 items-center">
          <Folder class="size-5.5 mb-0.5 md:size-6.5" />
          <h3 class="text-lg md:text-[26px] font-semibold">Projekty</h3>
        </div>
        <!-- <p class="text-muted-foreground text-[15px]">Pomocí ... projekt upravte nebo odstraňte.</p> -->
      </div>

      <AddProjectDialog />
    </div>

    <Tabs v-if="!isLoading" default-value="uncompleted" class="w-full -mt-3 md:mt-0 pb-8">
      <TabsList
        class="flex mt-8 h-auto bg-transparent p-0 pb-px border-b border-border rounded-none"
      >
        <TabsTrigger
          value="uncompleted"
          class="flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary"
        >
          <Folder class="size-4" />
          <span>Nesplněné</span>
        </TabsTrigger>
        <TabsTrigger
          value="completed"
          class="flex gap-2 items-center rounded-none border-b-2 border-transparent data-[state=active]:border-primary bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none pb-2.5 -mb-0.5 data-[state=active]:text-primary"
        >
          <FolderCheck class="size-4" />
          <span>Splněné</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="uncompleted" class="mt-1 md:mt-6">
        <ProjectsTabContent
          :projects="projects?.uncompleted || []"
          empty-message="Žádné nesplněné projekty."
        />
      </TabsContent>

      <TabsContent value="completed" class="mt-1 md:mt-6">
        <ProjectsTabContent
          :projects="projects?.completed || []"
          empty-message="Žádné splněné projekty."
        />
      </TabsContent>
    </Tabs>
  </div>
</template>
