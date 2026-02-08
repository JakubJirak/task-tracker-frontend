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
  <div class="px-8 py-2">
    <div class="flex gap-3 items-center mb-2">
      <User class="size-8" />
      <h3 class="text-[26px] font-semibold">Profil</h3>
    </div>

    <Separator class="my-6" />

    <div class="mt-10 space-y-4">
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
        <p class="font-semibold">{{ df.format(new Date(user?.data.created_at as string)) }}</p>
      </div>
    </div>
  </div>
</template>
