<script setup lang="ts">
import { RouterView } from 'vue-router'
import './assets/main.css'
import axios from 'axios'
import { client } from './client/client.gen'
import router from './router'

const cusomAxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_API_URL,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

cusomAxiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      router.push({ name: 'login' })
    }
    return Promise.reject(error)
  },
)

client.setConfig({
  axios: cusomAxiosInstance,
})
</script>

<template>
  <RouterView />
</template>
