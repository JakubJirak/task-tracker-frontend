<script setup lang="ts">
import Button from './ui/button/Button.vue'
</script>

<template>
  <div class="flex items-center justify-center gap-4 mt-10 flex-col">
    Neplatná adresa, prosím zkontrolujte URL.
    <Button asChild>
      <RouterLink to="/">Zpět na domovskou stránku</RouterLink>
    </Button>
  </div>
</template>
