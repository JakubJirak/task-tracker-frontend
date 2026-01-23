<script setup lang="ts">
import { User } from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
</script>

<template>
  <div class="px-8 py-2">
    <div class="flex gap-3 items-center mb-2">
      <User class="size-8" />
      <h3 class="text-[26px] font-semibold">Profil</h3>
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
