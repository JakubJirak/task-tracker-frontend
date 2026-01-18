<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue'
</script>

<template>
  <div class="p-4">
    <div class="flex gap-2">
      <Button asChild>
        <RouterLink to="/register">Register</RouterLink>
      </Button>
      <Button asChild>
        <RouterLink to="/login">Login</RouterLink>
      </Button>
    </div>
  </div>
</template>
