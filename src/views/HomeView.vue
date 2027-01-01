<script setup lang="ts">
import dashboardImage from '@/assets/landing/dashboard.webp'
import projectImage from '@/assets/landing/project.webp'
import schoolImage from '@/assets/landing/school.webp'
import tasksImage from '@/assets/landing/tasks.webp'
import LandingFeature from '@/components/landing/LandingFeature.vue'
import LandingNav from '@/components/landing/LandingNav.vue'
import { Button } from '@/components/ui/button'
import { Github, Mail } from 'lucide-vue-next'

const features = [
  {
    title: 'Projekty',
    text: 'Větší věci si rozdělte na podprojekty a úkoly. U každého projektu vidíte, kolik procent už je hotovo.',
    image: projectImage,
    alt: 'Detail projektu Web pro kavárnu s úkoly, podprojekty a ukazatelem postupu',
  },
  {
    title: 'Úkoly a události',
    text: 'K úkolu přidejte popis a termín, po dokončení ho odškrtněte. Události máte zvlášť, seřazené na dnešek, tento týden a později.',
    image: tasksImage,
    alt: 'Přehled úkolů s termíny a barevnými tagy',
  },
  {
    title: 'Škola a tagy',
    text: 'Testy, prezentace a domácí úkoly mají vlastní přehled podle týdnů. Barevné tagy si vytvoříte podle sebe.',
    image: schoolImage,
    alt: 'Školní termíny rozdělené na dnešek, tento týden a příští týden',
  },
]
</script>

<template>
  <LandingNav />

  <main>
    <section class="mx-auto max-w-6xl px-4 pt-14 pb-16 text-center md:px-8 md:pt-24 md:pb-24">
      <h1 class="text-4xl font-bold tracking-tight text-balance md:text-6xl">
        Úkoly i celé projekty na jednom místě.
        <span class="mt-2 block text-[oklch(0.7_0.17_285)]">Task Tracker</span>
      </h1>
      <p class="mx-auto mt-6 max-w-xl text-lg text-balance text-muted-foreground">
        Co je potřeba dnes, co tento týden a jak daleko jsou vaše projekty.
      </p>
      <Button size="xl" class="mt-8" as-child>
        <RouterLink :to="{ name: 'register' }">Zaregistrovat se</RouterLink>
      </Button>
      <img
        :src="dashboardImage"
        alt="Dashboard aplikace Task Tracker s dnešními úkoly, událostmi a školou"
        width="1920"
        height="1200"
        fetchpriority="high"
        class="mt-12 h-auto w-full rounded-xl border md:mt-16"
      />
    </section>

    <section id="funkce" class="border-t">
      <div class="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <h2 class="text-3xl font-bold tracking-tight md:text-4xl">Funkce</h2>
        <div class="mt-10 space-y-16 md:mt-14 md:space-y-24">
          <LandingFeature
            v-for="(feature, index) in features"
            :key="feature.title"
            v-bind="feature"
            :reverse="index % 2 === 1"
          />
        </div>
      </div>
    </section>

    <section id="kontakt" class="border-t">
      <div class="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <h2 class="text-3xl font-bold tracking-tight md:text-4xl">Kontakt</h2>
        <p class="mt-3 text-muted-foreground">Máte dotaz nebo jste našli chybu? Napište mi.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <Button variant="outline" size="lg" as-child>
            <a href="mailto:jakub@jirak.dev"><Mail aria-hidden="true" /> jakub@jirak.dev</a>
          </Button>
          <Button variant="outline" size="lg" as-child>
            <a href="https://github.com/JakubJirak"><Github aria-hidden="true" /> GitHub</a>
          </Button>
        </div>
      </div>
    </section>
  </main>

  <footer class="border-t">
    <div class="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground md:px-8">
      Vytvořil
      <a
        href="https://jakub.jirak.dev"
        class="text-foreground underline underline-offset-4 hover:no-underline"
        >Jakub Jirák</a
      >
    </div>
  </footer>
</template>
