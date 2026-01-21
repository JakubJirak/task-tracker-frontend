<script setup lang="ts">
  import { tasksIndexOptions } from '@/client/@tanstack/vue-query.gen';
import AddTaskDialog from '@/components/tasks/AddTaskDialog.vue';
import { Separator } from '@/components/ui/separator';
import { useQuery } from '@tanstack/vue-query';
import { ListCheck } from 'lucide-vue-next';

const {data: tasks} = useQuery({
  ...tasksIndexOptions()
})
</script>

<template>
  <div class="px-8 py-2">
    <div class="flex">
      <div class="flex-1">
        <div class="flex gap-3 items-center mb-3">
          <ListCheck class="size-6.5" />
          <h3 class="text-[26px] font-semibold">Úkoly</h3>
        </div>
        <p class="text-muted-foreground text-[15px]">
          Klikněte na tag pro možnosti úpravy nebo smazání.
        </p>
      </div>

      <AddTaskDialog />
    </div>

    <Separator class="my-6" />

    <div class="space-y-8 lg:space-y-10">
      <pre v-if="tasks">{{ tasks }}</pre>
    </div>
  </div>
</template>
