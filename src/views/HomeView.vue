<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue'
</script>

<template>
  <div class="p-4">
    <div class="flex gap-2">
      <Button asChild>
        <RouterLink :to="{ name: 'register' }">Register</RouterLink>
      </Button>
      <Button asChild>
        <RouterLink :to="{ name: 'login' }">Login</RouterLink>
      </Button>
      <Button asChild>
        <RouterLink :to="{ name: 'dashboard' }">Dashboard</RouterLink>
      </Button>
    </div>
  </div>
</template>
