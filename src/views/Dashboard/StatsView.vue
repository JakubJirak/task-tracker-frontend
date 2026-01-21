<script setup lang="ts">
import { Separator } from '@/components/ui/separator'
import { ChartColumn } from 'lucide-vue-next'
</script>

<template>
  <div class="px-8 py-2">
    <div class="flex gap-3 items-center mb-3">
      <ChartColumn class="size-8" />
      <h3 class="text-[26px] font-semibold">Statistiky</h3>
    </div>
    <p class="text-muted-foreground text-[15px]">
      Klikněte na tag pro možnosti úpravy nebo smazání.
    </p>

    <Separator class="my-6" />

    <div class="space-y-8 lg:space-y-10">
      <p>udalosti</p>
    </div>
  </div>
</template>
