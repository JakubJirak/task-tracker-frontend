<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { GalleryVerticalEnd } from 'lucide-vue-next'

const links = [
  { label: 'Domů', to: { name: 'home' } },
  { label: 'Funkce', to: { name: 'home', hash: '#funkce' } },
  { label: 'Kontakt', to: { name: 'home', hash: '#kontakt' } },
]
</script>

<template>
  <header class="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
    <nav
      aria-label="Hlavní navigace"
      class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-8"
    >
      <RouterLink :to="{ name: 'home' }" class="flex items-center gap-3 font-semibold">
        <span class="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
          <GalleryVerticalEnd class="size-5" aria-hidden="true" />
        </span>
        Task Tracker
      </RouterLink>

      <div class="flex items-center gap-8">
        <ul class="hidden items-center gap-8 text-sm md:flex">
          <li v-for="link in links" :key="link.label">
            <RouterLink
              :to="link.to"
              class="text-muted-foreground transition-colors hover:text-foreground"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
        <Button variant="second" as-child>
          <RouterLink :to="{ name: 'login' }">Přihlásit se</RouterLink>
        </Button>
      </div>
    </nav>
  </header>
</template>
