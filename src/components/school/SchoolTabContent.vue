<script setup lang="ts">
import type { EventResource } from '@/client'
import SchoolLi from '@/components/school/SchoolLi.vue'
import type { FunctionalComponent } from 'vue'

interface SchoolGroup {
  title: string
  icon?: FunctionalComponent
  schools: Array<EventResource>
}

interface Props {
  schools?: Array<EventResource>
  groups?: Array<SchoolGroup>
  emptyMessage?: string
}

const props = withDefaults(defineProps<Props>(), {
  emptyMessage: 'Žádné školní události.',
})
</script>

<template>
  <!-- Grouped display -->
  <div v-if="props.groups">
    <div
      v-if="groups!.every((g) => !g.schools || g.schools.length === 0)"
      class="py-8 text-center text-muted-foreground"
    >
      {{ emptyMessage }}
    </div>
    <template v-else v-for="(group, index) in groups" :key="index">
      <div v-if="group.schools && group.schools.length > 0" class="mb-8 last:mb-0">
        <div class="flex gap-2 items-center mb-4">
          <component v-if="group.icon" :is="group.icon" class="size-5" />
          <h3 class="text-lg font-semibold">
            {{ group.title }} <span class="text-sm">({{ group.schools.length }}x)</span>
          </h3>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
          <SchoolLi v-for="school in group.schools" :key="school.id" :school />
        </div>
      </div>
    </template>
  </div>

  <!-- Flat display -->
  <div v-else>
    <div v-if="!schools || schools.length === 0" class="py-8 text-center text-muted-foreground">
      {{ emptyMessage }}
    </div>
    <div v-else class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
      <SchoolLi v-for="school in schools" :key="school.id" :school />
    </div>
  </div>
</template>
