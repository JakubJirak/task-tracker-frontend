<script lang="ts">
export const description = 'A sidebar that collapses to icons.'
export const iframeHeight = '800px'
export const containerClass = 'w-full h-full'
</script>

<script setup lang="ts">
import AppSidebar from '@/components/AppSidebar.vue'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { RouterLink, useRoute } from 'vue-router'
import { computed, provide, ref } from 'vue'

const projectBreadcrumbs = ref<Array<{ id: number; title: string }>>([])
provide('projectBreadcrumbs', projectBreadcrumbs)

const route = useRoute()

const routeNames: Record<string, string> = {
  dashboard: 'Domů',
  projects: 'Projekty',
  calendar: 'Kalendář',
  tasks: 'Úkoly',
  reminders: 'Události',
  school: 'Škola',
  stats: 'Statistiky',
  tags: 'Tagy',
  profile: 'Profil',
}

const breadcrumbs = computed<Array<{ name: string; link: string | null; isLast: boolean }>>(() => {
  const path = route.path

  // For /dashboard route (home)
  if (path === '/dashboard') {
    return [{ name: 'Domů', link: '/dashboard', isLast: true }]
  }

  // For /dashboard/others/... routes
  if (path.startsWith('/dashboard/others/')) {
    const pageName = path.split('/').pop() || ''
    const displayName = routeNames[pageName] || pageName.charAt(0).toUpperCase() + pageName.slice(1)
    return [
      { name: 'Ostatní', link: null, isLast: false },
      { name: displayName, link: null, isLast: true },
    ]
  }

  // For /dashboard/projects/:id routes - use breadcrumb data from query
  if (path.startsWith('/dashboard/projects/') && /\/dashboard\/projects\/\d+/.test(path)) {
    const crumbs: Array<{ name: string; link: string | null; isLast: boolean }> = [
      { name: 'Domů', link: '/dashboard', isLast: false },
      { name: 'Projekty', link: '/dashboard/projects', isLast: false },
    ]

    // Add project breadcrumbs from the query
    if (projectBreadcrumbs.value && projectBreadcrumbs.value.length > 0) {
      projectBreadcrumbs.value.forEach((breadcrumb, index) => {
        const isLast = index === projectBreadcrumbs.value.length - 1
        crumbs.push({
          name: breadcrumb.title,
          link: isLast ? null : `/dashboard/projects/${breadcrumb.id}`,
          isLast,
        })
      })
    }

    return crumbs
  }

  // For /dashboard/... routes (projects, calendar, reminders, school)
  const pageName = path.split('/').pop() || ''
  const displayName = routeNames[pageName] || pageName.charAt(0).toUpperCase() + pageName.slice(1)
  return [
    { name: 'Domů', link: '/dashboard', isLast: false },
    { name: displayName, link: null, isLast: true },
  ]
})
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <header
        class="flex h-14 md:h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
      >
        <div class="flex items-center gap-2 px-4">
          <SidebarTrigger class="-ml-1" />
          <Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <template v-for="(crumb, index) in breadcrumbs" :key="index">
                <BreadcrumbItem v-if="!crumb.isLast" class="hidden md:block">
                  <RouterLink :to="crumb.link || '#'">
                    <BreadcrumbLink>
                      {{ crumb.name }}
                    </BreadcrumbLink>
                  </RouterLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator v-if="!crumb.isLast" class="hidden md:block" />
                <BreadcrumbItem v-if="crumb.isLast">
                  <BreadcrumbPage>{{ crumb.name }}</BreadcrumbPage>
                </BreadcrumbItem>
              </template>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>
      <RouterView />
    </SidebarInset>
  </SidebarProvider>
</template>
