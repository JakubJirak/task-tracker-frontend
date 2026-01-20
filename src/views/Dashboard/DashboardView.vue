<script setup lang="ts">
import { getUserOptions } from '@/client/@tanstack/vue-query.gen'
import { useQuery } from '@tanstack/vue-query'

const { data: user, error } = useQuery({
  ...getUserOptions(),
})
</script>

<template>
  <div class="px-4">
    <p>Dashboard</p>
    <div v-if="error" class="text-red-500">Error: {{ error.message }}</div>
    <pre v-if="user">{{ user.data }}</pre>
  </div>
</template>
