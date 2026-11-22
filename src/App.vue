<script setup lang="ts">
import { RouterView } from 'vue-router'
import './assets/main.css'
import axios from 'axios'
import { client } from './client/client.gen'
import router from './router'
import { API_BASE_URL } from './lib/api-config'

const cusomAxiosInstance = axios.create({
  baseURL: API_BASE_URL,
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
  baseURL: API_BASE_URL,
  axios: cusomAxiosInstance,
})
</script>

<template>
  <RouterView />
</template>
