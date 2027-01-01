<script setup lang="ts">
import { Mail, User, UserRoundPlus } from 'lucide-vue-next'
import { Separator } from '@/components/ui/separator'
import { useQuery } from '@tanstack/vue-query'
import { getUserOptions } from '@/client/@tanstack/vue-query.gen'
import { DateFormatter } from '@internationalized/date'

const { data: user } = useQuery({
  ...getUserOptions(),
})

const df = new DateFormatter('cs-CZ', {
  dateStyle: 'long',
})
</script>

<template>
  <div class="px-2 md:px-8 pb-2">
    <div class="flex gap-2 px-2 md:px-0 md:gap-3 items-center">
      <User class="size-5.5 mb-0.5 md:size-7.5" />
      <h3 class="text-lg md:text-[26px] font-semibold">Profil</h3>
    </div>

    <Separator class="my-3 md:my-6" />

    <div class="mt-6 md:mt-10 space-y-4">
      <div class="flex items-center gap-2">
        <User class="size-5.5 text-muted-foreground" />
        <p class="">Jméno:</p>
        <p class="font-semibold">{{ user?.data.name }}</p>
      </div>
      <div class="flex items-center gap-2">
        <Mail class="size-5.5 text-muted-foreground" />
        <p class="">Email:</p>
        <p class="font-semibold">{{ user?.data.email }}</p>
      </div>
      <div class="flex items-center gap-2.5">
        <UserRoundPlus class="size-5.5 text-muted-foreground" />
        <p class="">Účet vytvořen:</p>
        <p v-if="user" class="font-semibold">
          {{ df.format(new Date(user.data.created_at as string)) }}
        </p>
      </div>
    </div>
  </div>
</template>
