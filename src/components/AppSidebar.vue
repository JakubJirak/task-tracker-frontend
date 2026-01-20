<script setup lang="ts">
import type { SidebarProps } from '@/components/ui/sidebar'

import {
  Bell,
  Calendar,
  ChartColumn,
  Folder,
  GraduationCap,
  Home,
  ListCheck,
  Settings2,
  Tag,
  User,
} from 'lucide-vue-next'
import NavMain from '@/components/NavMain.vue'
import NavProjects from '@/components/NavProjects.vue'
import NavUser from '@/components/NavUser.vue'
import TeamSwitcher from '@/components/TeamSwitcher.vue'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar'
import NavOther from './NavOther.vue'

const props = withDefaults(defineProps<SidebarProps>(), {
  collapsible: 'icon',
})

// This is sample data.
const data = {
  user: {
    name: 'test',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  navMain: [
    {
      title: 'Settings',
      url: '#',
      icon: Settings2,
      items: [
        {
          title: 'General',
          url: '#',
        },
        {
          title: 'Team',
          url: '#',
        },
        {
          title: 'Billing',
          url: '#',
        },
        {
          title: 'Limits',
          url: '#',
        },
      ],
    },
  ],
  projects: [
    {
      name: 'Dashboard',
      url: '/dashboard',
      icon: Home,
    },
    {
      name: 'Kalendář',
      url: '/dashboard/calendar',
      icon: Calendar,
    },
    {
      name: 'Projekty',
      url: '/dashboard/projects',
      icon: Folder,
    },

    {
      name: 'Úkoly',
      url: '/dashboard/tasks',
      icon: ListCheck,
    },
    {
      name: 'Události',
      url: '/dashboard/reminders',
      icon: Bell,
    },
    {
      name: 'Škola',
      url: '/dashboard/school',
      icon: GraduationCap,
    },
  ],
  others: [
    {
      name: 'Statistiky',
      url: '/dashboard/others/stats',
      icon: ChartColumn,
    },
    {
      name: 'Tagy',
      url: '/dashboard/others/tags',
      icon: Tag,
    },
    {
      name: 'Profil',
      url: '/dashboard/others/profile',
      icon: User,
    },
  ],
}
</script>

<template>
  <Sidebar v-bind="props">
    <SidebarHeader>
      <TeamSwitcher />
    </SidebarHeader>
    <SidebarContent>
      <NavProjects :projects="data.projects" />
      <NavOther :projects="data.others" />
      <NavMain :items="data.navMain" />
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="data.user" />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
</template>
