<script setup lang="ts">
import { Separator } from '@/components/ui/separator'
import { ChartColumn } from 'lucide-vue-next'
</script>

<template>
  <div class="px-8 pb-2">
    <div class="flex gap-3 items-center mb-2">
      <ChartColumn class="size-8" />
      <h3 class="text-[26px] font-semibold">Statistiky</h3>
    </div>

    <Separator class="my-6" />

    <div class="space-y-8 lg:space-y-10">
      <p>udalosti</p>
    </div>
  </div>
</template>
