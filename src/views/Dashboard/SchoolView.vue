<script setup lang="ts">
import {
  Calendar1,
  CalendarArrowDown,
  CalendarArrowUp,
  CalendarCheck2,
  CalendarClock,
  GraduationCap,
} from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
import AddSchoolDialog from '@/components/school/AddSchoolDialog.vue'
import { useQuery } from '@tanstack/vue-query'
import { eventsIndexOptions } from '@/client/@tanstack/vue-query.gen'
import SchoolLi from '@/components/school/SchoolLi.vue'
import Accordion from '@/components/ui/accordion/Accordion.vue'
import AccordionItem from '@/components/ui/accordion/AccordionItem.vue'
import AccordionTrigger from '@/components/ui/accordion/AccordionTrigger.vue'
import AccordionContent from '@/components/ui/accordion/AccordionContent.vue'
import type { EventResource } from '@/client/types.gen'

const { data: schoolsData, isLoading } = useQuery({
  ...eventsIndexOptions({ query: { event_type: 'school' } }),
})

const schools = schoolsData as unknown as {
  before: Array<EventResource>
  today: Array<EventResource>
  thisWeek: Array<EventResource>
  nextWeek: Array<EventResource>
  later: Array<EventResource>
}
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

    <Accordion
      v-if="!isLoading"
      type="multiple"
      collapsible
      :default-value="['today', 'thisWeek', 'nextWeek']"
    >
      <AccordionItem v-if="!schools || schools.today.length > 0" value="today">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <Calendar1 class="size-5" />
            <h3 class="text-lg font-semibold">
              Dnes <span v-if="schools">({{ schools.today.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="schools" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <SchoolLi v-for="school in schools.today" :key="school.id" :school />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem v-if="!schools || schools.thisWeek.length > 0" value="thisWeek">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <CalendarArrowDown class="size-5" />
            <h3 class="text-lg font-semibold">
              Tento týden <span v-if="schools">({{ schools.thisWeek.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="schools" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <SchoolLi v-for="school in schools.thisWeek" :key="school.id" :school />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem v-if="!schools || schools.nextWeek.length > 0" value="nextWeek">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <CalendarArrowUp class="size-5" />
            <h3 class="text-lg font-semibold">
              Příští týden <span v-if="schools">({{ schools.nextWeek.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="schools" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <SchoolLi v-for="school in schools.nextWeek" :key="school.id" :school />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem v-if="!schools || schools.later.length > 0" value="later">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <CalendarClock class="size-5" />
            <h3 class="text-lg font-semibold">
              Pozdější <span v-if="schools">({{ schools.later.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="schools" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <SchoolLi v-for="school in schools.later" :key="school.id" :school />
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem v-if="!schools || schools.before.length > 0" value="before">
        <AccordionTrigger>
          <div class="flex gap-2 items-center">
            <CalendarCheck2 class="size-5" />
            <h3 class="text-lg font-semibold">
              Předešlé události <span v-if="schools">({{ schools.before.length }}x)</span>
            </h3>
          </div>
        </AccordionTrigger>
        <AccordionContent class="pb-8">
          <div v-if="schools" class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <SchoolLi v-for="school in schools.before" :key="school.id" :school />
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>

    <!-- <div v-if="schools" class="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] gap-6">
      <SchoolLi v-for="school in schools.data" :key="school.id" :school="school" />
    </div> -->
  </div>
</template>
