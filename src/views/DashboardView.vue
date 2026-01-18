<script setup lang="ts">
import axios from 'axios'
import { ref } from 'vue'

const user = ref(null)

const getUser = async () => {
  await axios
    .get('http://localhost:8000/api/user', { withCredentials: true })
    .then((response) => {
      console.log(response.data)
      user.value = response.data
    })
    .catch((error) => {
      console.error('There was an error!', error)
    })
}
getUser()
</script>

<template>
  <main>
    <p>dashboard</p>
    <pre v-if="user">{{ user }}</pre>
  </main>
</template>
