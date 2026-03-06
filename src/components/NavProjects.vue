<script setup lang="ts">
import type { LucideIcon } from 'lucide-vue-next'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { RouterLink, useRoute } from 'vue-router'

defineProps<{
  projects: {
    name: string
    url: string
    icon: LucideIcon
  }[]
}>()

const route = useRoute()
const { setOpenMobile } = useSidebar()

const isActive = (url: string) => {
  if (url.startsWith('/dashboard/projects')) {
    return route.path.startsWith('/dashboard/projects')
  }
  return route.path === url
}
</script>

<template>
  <SidebarGroup>
    <SidebarGroupLabel>Domů</SidebarGroupLabel>
    <SidebarMenu>
      <SidebarMenuItem v-for="item in projects" :key="item.name">
        <SidebarMenuButton as-child :is-active="isActive(item.url)" @click="setOpenMobile(false)">
          <RouterLink :to="item.url">
            <component :is="item.icon" />
            <span>{{ item.name }}</span>
          </RouterLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
</template>
