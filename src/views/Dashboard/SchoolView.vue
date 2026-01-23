<script setup lang="ts">
import { GraduationCap } from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
import AddSchoolDialog from '@/components/school/AddSchoolDialog.vue'
import { useQuery } from '@tanstack/vue-query'
import { eventsIndexOptions } from '@/client/@tanstack/vue-query.gen'
import SchoolLi from '@/components/school/SchoolLi.vue'

const { data: schools } = useQuery({
  ...eventsIndexOptions({ query: { event_type: 'school' } }),
})
</script>

<template>
  <div class="px-8 py-2">
    <div class="flex">
      <div class="flex-1">
        <div class="flex gap-3 items-center mb-2">
          <GraduationCap class="size-8" />
          <h3 class="text-[26px] font-semibold">Škola</h3>
        </div>
        <p class="text-muted-foreground text-[15px]">
          Filtrujte události podle tagů, pomocí ... událost upravte nebo odstraňte.
        </p>
      </div>

      <AddSchoolDialog />
    </div>

    <Separator class="my-6" />

    <div v-if="schools" class="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] gap-6">
      <SchoolLi v-for="school in schools.data" :key="school.id" :school="school" />
    </div>
  </div>
</template>
