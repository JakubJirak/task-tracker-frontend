<script setup lang="ts">
import { RouterView } from 'vue-router'
import './assets/main.css'
import axios from 'axios'
import { client } from './client/client.gen'

const cusomAxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_API_URL,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

client.setConfig({
  axios: cusomAxiosInstance,
})
</script>

<template>
  <RouterView />
</template>
